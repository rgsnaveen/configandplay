import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Player, Team } from '../../models/team.model';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-player-details',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './player-details.component.html',
  styleUrls: ['./player-details.component.scss']
})
export class PlayerDetailsComponent implements OnInit {
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  player$: Observable<(Player & { teamName: string }) | null> | undefined;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.player$ = this.store.select((state: any) => {
        const teams: Team[] = state.teams.teams || [];
        for (const team of teams) {
          const player = team.players?.find((p: any) => p.id === id);
          if (player) {
            return { ...player, teamName: team.name };
          }
        }
        return null;
      });
    }
  }

  goBack() {
    this.router.navigate(['/players']);
  }

  editPlayer(player: Player) {
    this.router.navigate(['/players/update', player.id]);
  }
}