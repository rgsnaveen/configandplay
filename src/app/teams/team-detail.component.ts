import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Team, Player } from '../models/team.model';
import { updatePlayer } from '../store/team.action';

@Component({
  selector: 'app-team-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './team-detail.component.html'
})
export class TeamDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private store = inject(Store);

  team$: Observable<Team | undefined> | undefined;

  ngOnInit() {
    this.team$ = this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        return this.store.select((state: any) => state.teams.teams).pipe(
          map((teams: Team[]) => teams.find(t => t.id === id))
        );
      })
    );
  }

  goBack() {
    this.router.navigate(['/teams']);
  }

  getRoleCount(players: Player[] | undefined, role: string): number {
    if (!players) return 0;
    return players.filter(p => p.position === role).length;
  }

  // Logic to assign Captain and ensure only one exists per team
  setCaptain(player: Player, team: Team) {
    if (player.isCaptain) return;

    // 1. Remove existing captain
    const currentCaptain = team.players?.find(p => p.isCaptain);
    if (currentCaptain) {
      this.store.dispatch(updatePlayer({ teamId: team.id, player: { ...currentCaptain, isCaptain: false } }));
    }

    // 2. Set new captain (and remove VC if they were VC)
    const updatedPlayer = { ...player, isCaptain: true, isViceCaptain: false };
    this.store.dispatch(updatePlayer({ teamId: team.id, player: updatedPlayer }));
  }

  setViceCaptain(player: Player, team: Team) {
    if (player.isViceCaptain) return;

    // 1. Remove existing vice captain
    const currentViceCaptain = team.players?.find(p => p.isViceCaptain);
    if (currentViceCaptain) {
      this.store.dispatch(updatePlayer({ teamId: team.id, player: { ...currentViceCaptain, isViceCaptain: false } }));
    }

    // 2. Set new vice captain (and remove Captain if they were Captain)
    const updatedPlayer = { ...player, isViceCaptain: true, isCaptain: false };
    this.store.dispatch(updatePlayer({ teamId: team.id, player: updatedPlayer }));
  }
}