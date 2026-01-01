import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Team } from '../models/team.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private store = inject(Store);
  teams$: Observable<Team[]> | undefined;
  playersCount$: Observable<number> | undefined;

  ngOnInit() {
    this.teams$ = this.store.select((state: any) => state.teams.teams);
    this.playersCount$ = this.teams$.pipe(
      map(teams => teams ? teams.flatMap(t => t.players || []).length : 0)
    );
  }
}
