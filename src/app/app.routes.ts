import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'teams',
    loadComponent: () =>
      import('./teams/teams.component').then(m => m.TeamsComponent)
  },
  {
    path: 'teams/details/:id',
    loadComponent: () =>
      import('./teams/team-detail.component').then(m => m.TeamDetailComponent)
  },
  {
    path: 'players/create',
    loadComponent: () =>
      import('./players/create-player/create-player.component').then(m => m.CreatePlayerComponent)
  },
  {
    path: 'players/update/:id',
    loadComponent: () =>
      import('./players/update-player/update-player.component').then(m => m.UpdatePlayerComponent)
  },
  {
    path: 'players/details/:id',
    loadComponent: () =>
      import('./players/player-detail/player-details.component').then(m => m.PlayerDetailsComponent)
  },
  {
    path: 'players',
    loadComponent: () =>
      import('./players/players.component').then(m => m.PlayersComponent)
  },
  {
    path: 'team-formation',
    loadComponent: () =>
      import('./team-formation/team-formation.component').then(m => m.TeamFormationComponent)
  },
];
