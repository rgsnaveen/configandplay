import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Team } from '../../models/team.model';
import { addPlayer } from '../../store/team.action';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-create-player',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatRadioModule
  ],
  templateUrl: './create-player.component.html',
  styleUrls: ['./create-player.component.scss']
})
export class CreatePlayerComponent {
  playerForm: FormGroup;
  teams$: Observable<Team[]>;
  teams: Team[] = [];

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: Router
  ) {
    this.teams$ = this.store.select((state: any) => state.teams.teams);
    this.teams$.subscribe(t => this.teams = t || []);
    this.playerForm = this.fb.group({
      name: ['', Validators.required],
      profilePictureUrl: [''],
      position: [''],
      team: ['', Validators.required]
    });
  }

  assignRandomImage() {
    const randomNumber = Math.floor(Math.random() * 99) + 1;
    this.playerForm.patchValue({
      profilePictureUrl: `https://randomuser.me/api/portraits/men/${randomNumber}.jpg`
    });
  }

  onSubmit() {
    if (this.playerForm.valid) {
      const player = { ...this.playerForm.value, id: Math.random().toString(36).substr(2, 9) };
      console.log('Dispatching addPlayer:', player);
      this.store.dispatch(addPlayer({ teamId: player.team, player }));
      this.router.navigate(['/players']);
    }
  }

  onCancel() {
    this.router.navigate(['/players']);
  }
}