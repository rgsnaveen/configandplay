import { createAction, props } from '@ngrx/store';
import { Team, Player } from '../models/team.model';

export const addTeam = createAction('[Team] Add', props<{ team: Team }>());
export const deleteTeam = createAction('[Team] Delete', props<{ id: string }>());
export const deleteAllTeams = createAction('[Team] Delete All');
export const addPlayer = createAction(
  '[Team] Add Player',
  props<{ teamId: string, player: Player }>()
);

export const updatePlayer = createAction(
  '[Team] Update Player',
  props<{ teamId: string, player: Player }>()
);

export const deletePlayer = createAction(
  '[Team] Delete Player',
  props<{ teamId: string, playerId: string }>()
);

// Optionally: Delete all players from a team
export const deleteAllPlayers = createAction(
  '[Team] Delete All Players',
  props<{ teamId: string }>()
);
