import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatTableDataSource } from '@angular/material/table';
import { Player ,Team} from '../models/team.model';
import { addPlayer, deletePlayer, deleteAllPlayers } from '../store/team.action';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { AsyncPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddPlayerDialogComponent } from '../team-formation/add-player-dialog.component';

@Component({
  selector: 'app-players',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    AsyncPipe,
    MatIconModule,
    MatCardModule,
    MatDialogModule
  ],
  templateUrl: './players.component.html',
  styleUrls: ['./players.component.scss']
})
export class PlayersComponent implements OnInit {
  private store = inject(Store);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  displayedColumns = ['name','profilePicture', 'position', 'team', 'actions'];
  dataSource = new MatTableDataSource<any>();

  teams: Team[] = []; // For team name lookup
  selectedTeamId: string = '';
  allPlayers: Player[] = [];

  constructor() {}

  ngOnInit() {
    // Select teams for lookup
    this.store.select((state: any) => state.teams.teams).subscribe((teams: Team[]) => {
      this.teams = teams || [];
      this.allPlayers = this.teams.flatMap(t => t.players || []);
      this.filterByTeam(this.selectedTeamId);
    });
  }

  addPlayer() {
    const dialogRef = this.dialog.open(AddPlayerDialogComponent, {
      width: '400px',
      data: { teams: this.teams } // No position passed, so dropdown will show
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const newPlayer: Player = {
          id: 'player_' + new Date().getTime(),
          name: result.name,
          position: result.position,
          team: result.teamId,
          profilePictureUrl: result.profilePictureUrl
        };
        this.store.dispatch(addPlayer({ teamId: result.teamId, player: newPlayer }));
      }
    });
  }

  updatePlayer(player: Player) {
    this.router.navigate(['/players/update', player.id]);
  }

  viewPlayerDetails(player: Player) {
    this.router.navigate(['/players/details', player.id]);
  }

  deletePlayer(playerId: string, teamId: string) {
    this.store.dispatch(deletePlayer({ teamId, playerId }));
  }

  deleteAllPlayers(){
    this.store.dispatch(deleteAllPlayers({teamId: this.teams[0].id}));
  }

  // Utility for display (optional, depending on how your Player.team refers to the team)
  getTeamName(teamId: string) {
    return this.teams.find(t => t.id === teamId)?.name || '';
  }
    deletePlayersByTeam(): void {
    const teamName = prompt("Please enter the name of the team to delete:");

    if (teamName) {
      // Filter players to find matches for the entered team
      const playersToDelete = this.dataSource.data.filter(player => this.getTeamName(player.team) === teamName);

      if (playersToDelete.length === 0) {
        alert(`No players found for team: ${teamName}`);
        return;
      }

      if (confirm(`Are you sure you want to delete ${playersToDelete.length} players from team "${teamName}"?`)) {
        // Iterate and delete each player found
        // Note: Ideally, your backend would support a bulk delete by team endpoint.
        playersToDelete.forEach(player => {
          this.deletePlayer(player.id, player.team);
        });
      }
    }
  }

  filterByTeam(teamId: string) {
    this.selectedTeamId = teamId;
    if (teamId) {
      this.dataSource.data = this.allPlayers.filter(p => p.team === teamId);
    } else {
      this.dataSource.data = [...this.allPlayers];
    }
  }

}
