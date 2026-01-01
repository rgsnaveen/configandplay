import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-create-team',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule],
  templateUrl: './create-team.component.html',
  styleUrl: './create-team.component.scss'
})
export class CreateTeamComponent {
  teamForm: FormGroup;

  constructor(
    private dialogRef: MatDialogRef<CreateTeamComponent>,
    private fb: FormBuilder
  ) {
    // Form with required "name" field
    this.teamForm = this.fb.group({
      name: ['', Validators.required]
    });
  }

  // Called when form is submitted
  onSubmit() {
    if (this.teamForm.valid) {
      this.dialogRef.close(this.teamForm.value); 
      // closes dialog & sends form data back to TeamsComponent
    }
  }

  // Close without returning data
  onCancel() {
    this.dialogRef.close();
  }

}
