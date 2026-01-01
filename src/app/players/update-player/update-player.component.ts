import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Team,Player } from '../../models/team.model';
import { updatePlayer } from '../../store/team.action';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-update-player-screen',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './update-player.component.html',
  styleUrls: ['./update-player.component.scss']
})
export class UpdatePlayerComponent implements OnInit {
  form: FormGroup;
  teams$: Observable<Team[]>;
  teams: Team[] = [];

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.teams$ = this.store.select((state: any) => state.teams.teams);
    this.teams$.subscribe(t => this.teams = t || []);
    this.form = this.fb.group({
      id: [''],
      name: [''],
      position: [''],
      profilePictureUrl: [''],
      team: ['', Validators.required]
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.store.select((state: any) => {
        const teams: Team[] = state.teams.teams || [];
        for (const team of teams) {
          const player = team.players?.find((p: any) => p.id == id);
          if (player) {
            return { ...player, team: team.id };
          }
        }
        return null;
      })
        .subscribe(player => {
          if (player) {
            this.form.patchValue(player);
          }
        });
    }
  }

  onSubmit() {
    if (this.form.valid) {
      this.store.dispatch(updatePlayer({ teamId: this.form.value.team, player: this.form.value }));
      this.router.navigate(['/players']);
    }
  }

  onCancel() {
    this.router.navigate(['/players']);
  }
}
