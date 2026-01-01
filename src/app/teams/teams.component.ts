import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Team } from '../models/team.model';
import { deleteAllTeams, deleteTeam } from '../store/team.action';
import { AsyncPipe, CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { addTeam } from '../store/team.action'
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ConfirmationDialogComponent } from '../shared/confirmation-dialog.component';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [MatTableModule, AsyncPipe, CommonModule, MatButtonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatIconModule, MatCardModule, MatDialogModule],
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.scss']
})
export class TeamsComponent {
  private store = inject(Store);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  displayedColumns: string[] = ['id', 'name','players', 'actions'];
  dataSource = new MatTableDataSource<Team>();
  teamForm: FormGroup = this.fb.group({
    name: ['', Validators.required]
  });

  ngOnInit() {
    this.store.select((state: any) => state.teams.teams).subscribe((teams: Team[] = []) => {
      this.dataSource.data = teams;
    });
  }

  onDelete(id: string) {
    const team = this.dataSource.data.find(t => t.id === id);
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '350px',
      data: {
        title: 'Delete Team',
        message: `Are you sure you want to delete ${team?.name}?`,
        type: 'confirm'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.store.dispatch(deleteTeam({ id }));
      }
    });
  }
  createNew(){
    if (this.teamForm.valid) {
      const newTeam: Team = { id: this.generate6DigitId(), name: this.teamForm.value.name, players: [] };
      this.store.dispatch(addTeam({ team: newTeam }));
      this.teamForm.reset();
    }
  }
 generate6DigitId(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
  }
  deleteAllTeams(){
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '350px',
      data: {
        title: 'Delete All Teams',
        message: 'Are you sure you want to delete all teams? This action cannot be undone.',
        type: 'confirm'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.store.dispatch(deleteAllTeams());
      }
    });
  }
  viewTeamDetails(team: Team) {
    this.router.navigate(['/teams/details', team.id]);
  }
}
