import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { Observable, combineLatest, BehaviorSubject } from 'rxjs';
import { map, take, withLatestFrom } from 'rxjs/operators';
import { Team, Player } from '../models/team.model';
import { addTeam, addPlayer, deletePlayer as deletePlayerAction } from '../store/team.action';
import { AddPlayerDialogComponent } from './add-player-dialog.component';
import { ConfirmationDialogComponent } from '../shared/confirmation-dialog.component';

@Component({
  selector: 'app-team-formation',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatCheckboxModule,
    MatTabsModule,
    MatExpansionModule,
    MatDialogModule
  ],
  templateUrl: './team-formation.component.html',
  styleUrl: './team-formation.component.scss'
})
export class TeamFormationComponent implements OnInit {
  private store = inject(Store);
  private fb = inject(FormBuilder);
  private dialog = inject(MatDialog);

  teams$: Observable<Team[]> = this.store.select((state: any) => state.teams.teams);
  teams: Team[] = [];
  allPlayers: Player[] = [];
  
  private formedTeamSubject = new BehaviorSubject<Player[]>([]);
  formedTeam$ = this.formedTeamSubject.asObservable();
  private totalNeededSubject = new BehaviorSubject<number>(0);
  totalNeeded$ = this.totalNeededSubject.asObservable();

  remainingSlots$: Observable<number>;
  
  configForm: FormGroup;
  
  // Standard positions to iterate over in the UI
  positions = ['Batsman', 'Bowler', 'All-Rounder', 'WicketKeeper'];

  selectedTeamA: string = '';
  selectedTeamB: string = '';
  maxTeamA: number = 0;
  maxTeamB: number = 0;

  constructor() {
    this.configForm = this.fb.group({
      totalPlayers: [11, [Validators.required, Validators.min(1)]],
      teamA: ['', Validators.required],
      teamB: ['', Validators.required],
      teamAMax: [6, [Validators.required, Validators.min(1)]],
      teamBMax: [5, [Validators.required, Validators.min(1)]],
    });

    this.remainingSlots$ = combineLatest([this.totalNeeded$, this.formedTeam$]).pipe(
      map(([total, formed]) => total - formed.length)
    );
  }

  ngOnInit() {
    this.formedTeamSubject.next([]);
    this.totalNeededSubject.next(0);
    this.teams$.subscribe(teams => {
      this.teams = teams || [];
      // If formation is active (teams selected), keep the list filtered to those teams
      if (this.selectedTeamA && this.selectedTeamB) {
        this.allPlayers = this.teams
          .filter(t => t.id === this.selectedTeamA || t.id === this.selectedTeamB)
          .flatMap(t => t.players || []);
      } else {
        this.allPlayers = this.teams.flatMap(t => t.players || []);
      }
    });
  }

  setTotal() {
    if (this.configForm.valid) {
      const val = this.configForm.value;
      this.totalNeededSubject.next(val.totalPlayers);
      this.selectedTeamA = val.teamA;
      this.selectedTeamB = val.teamB;
      this.maxTeamA = val.teamAMax;
      this.maxTeamB = val.teamBMax;

      this.allPlayers = this.teams
        .filter(t => t.id === this.selectedTeamA || t.id === this.selectedTeamB)
        .flatMap(t => t.players || []);
    }
  }

  togglePlayer(player: Player) {
    const current = this.formedTeamSubject.value;
    const exists = current.find(p => p.id === player.id);
    
    if (exists) {
      this.formedTeamSubject.next(current.filter(p => p.id !== player.id));
    } else {
      if (current.length >= this.totalNeededSubject.value) return;
      if (this.isTeamLimitReached(player.team)) return;
      
      this.formedTeamSubject.next([...current, player]);
    }
  }

  isTeamLimitReached(teamId: string): boolean {
    const current = this.formedTeamSubject.value;
    const count = current.filter(p => p.team === teamId).length;
    if (teamId === this.selectedTeamA) return count >= this.maxTeamA;
    if (teamId === this.selectedTeamB) return count >= this.maxTeamB;
    return false;
  }

  isDisabled(player: Player): boolean {
    if (this.isSelected(player)) return false; 
    return this.formedTeamSubject.value.length >= this.totalNeededSubject.value || this.isTeamLimitReached(player.team);
  }

  isSelected(player: Player): boolean {
    return this.formedTeamSubject.value.some(p => p.id === player.id);
  }

  getPlayersByPosition(pos: string): Player[] {
    return this.allPlayers.filter(p => p.position === pos);
  }

  getTeamName(teamId: string): string {
    return this.teams.find(t => t.id === teamId)?.name || '';
  }

  clearSquad() {
    this.formedTeamSubject.next([]);
  }

  getTeamCount(teamId: string): number {
    return this.formedTeamSubject.value.filter(p => p.team === teamId).length;
  }

  getRoleCount(teamId: string, position: string): number {
    return this.formedTeamSubject.value.filter(p => p.team === teamId && p.position === position).length;
  }

  getSelectedPlayersByRole(position: string): Player[] {
    return this.formedTeamSubject.value.filter(p => p.position === position);
  }

  addCustomPlayer(position: string) {
    const teams = this.teams.filter(t => t.id === this.selectedTeamA || t.id === this.selectedTeamB);

    const dialogRef = this.dialog.open(AddPlayerDialogComponent, {
      width: '400px',
      data: { position, teams }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const newPlayer: Player = {
          id: 'custom_' + new Date().getTime(),
          name: result.name,
          position: position,
          team: result.teamId,
          profilePictureUrl: result.profilePictureUrl
        };
        this.store.dispatch(addPlayer({ teamId: result.teamId, player: newPlayer }));
      }
    });
  }

  deletePlayer(player: Player) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '350px',
      data: {
        title: 'Delete Player',
        message: `Are you sure you want to delete ${player.name}?`,
        type: 'confirm'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (this.isSelected(player)) {
          this.togglePlayer(player);
        }
        this.store.dispatch(deletePlayerAction({ teamId: player.team, playerId: player.id }));
      }
    });
  }
}