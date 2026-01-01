import { createReducer, on } from '@ngrx/store';
import { Player } from '../models/team.model';

export interface TeamFormationState {
  totalPlayersNeeded: number;
  formedTeam: Player[];
}

export const initialState: TeamFormationState = {
  totalPlayersNeeded: 0,
  formedTeam: []
};

export const teamFormationReducer = createReducer(
  initialState,
);