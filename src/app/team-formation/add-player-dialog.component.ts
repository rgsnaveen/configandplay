import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-add-player-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <h2 mat-dialog-title>Create New {{ data.position || 'Player' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="flex flex-col gap-4 pt-4">
        <mat-form-field appearance="fill" class="w-full">
          <mat-label>Player Name</mat-label>
          <input matInput formControlName="name" placeholder="Enter player name">
          <mat-error *ngIf="form.get('name')?.hasError('required')">Name is required</mat-error>
        </mat-form-field>

        <mat-form-field *ngIf="!data.position" appearance="fill" class="w-full">
          <mat-label>Position</mat-label>
          <mat-select formControlName="position">
            <mat-option *ngFor="let pos of positions" [value]="pos">{{ pos }}</mat-option>
          </mat-select>
          <mat-error *ngIf="form.get('position')?.hasError('required')">Position is required</mat-error>
        </mat-form-field>

        <div class="flex gap-2 items-start">
          <mat-form-field appearance="fill" class="flex-grow">
            <mat-label>Profile Picture URL</mat-label>
            <input matInput formControlName="profilePictureUrl" placeholder="https://example.com/photo.jpg">
          </mat-form-field>
          <button mat-icon-button type="button" (click)="generateRandomImage()" class="mt-2" title="Generate Random Picture">
            <mat-icon>shuffle</mat-icon>
          </button>
        </div>

        <mat-form-field appearance="fill" class="w-full">
          <mat-label>Select Team</mat-label>
          <mat-select formControlName="teamId">
            <mat-option *ngFor="let team of data.teams" [value]="team.id">
              {{ team.name }}
            </mat-option>
          </mat-select>
          <mat-error *ngIf="form.get('teamId')?.hasError('required')">Team is required</mat-error>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" [disabled]="form.invalid" (click)="onSave()">Add Player</button>
    </mat-dialog-actions>
  `
})
export class AddPlayerDialogComponent {
  form: FormGroup;
  positions = ['Batsman', 'Bowler', 'All-Rounder', 'WicketKeeper'];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<AddPlayerDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { position?: string, teams: { id: string, name: string }[] }
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      teamId: ['', Validators.required],
      profilePictureUrl: [''],
      position: [data.position || '', Validators.required]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  generateRandomImage() {
    const randomId = Math.floor(Math.random() * 1000);
    this.form.patchValue({ profilePictureUrl: `https://i.pravatar.cc/300?u=${randomId}` });
  }
}