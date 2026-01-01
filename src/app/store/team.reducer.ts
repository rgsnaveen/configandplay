import { createReducer, on } from '@ngrx/store';
import { 
  addTeam, 
  deleteTeam, 
  deleteAllTeams, 
  addPlayer, 
  updatePlayer, 
  deletePlayer, 
  deleteAllPlayers 
} from './team.action';
import { Team, Player } from '../models/team.model';

export interface TeamState {
  teams: Team[];
}

export const initialState: TeamState = {
  teams: [
    {
      id:'271343',
      name:'CSK',
      players: [
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fa5',
          name: 'MS Dhoni',
          position: 'WicketKeeper',
          team: '271343',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/1.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fa7',
          name: 'Ravindra Jadeja',
          position: 'All-Rounder',
          team: '271343',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/2.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fa8',
          name: 'Ruturaj Gaikwad',
          position: 'Batsman',
          team: '271343',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/3.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fa9',
          name: 'Deepak Chahar',
          position: 'Bowler',
          team: '271343',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/4.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fa10',
          name: 'Moeen Ali',
          position: 'All-Rounder',
          team: '271343',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/11.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fa11',
          name: 'Shivam Dube',
          position: 'All-Rounder',
          team: '271343',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/12.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fa12',
          name: 'Ajinkya Rahane',
          position: 'Batsman',
          team: '271343',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/17.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fa13',
          name: 'Devon Conway',
          position: 'Batsman',
          team: '271343',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/18.jpg'
        }
      ]
    },
    {
      id: '271344',
      name: 'MI',
      players: [
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fb1',
          name: 'Rohit Sharma',
          position: 'Batsman',
          team: '271344',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/5.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fb2',
          name: 'Jasprit Bumrah',
          position: 'Bowler',
          team: '271344',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/6.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fb3',
          name: 'Suryakumar Yadav',
          position: 'Batsman',
          team: '271344',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/7.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fb4',
          name: 'Hardik Pandya',
          position: 'All-Rounder',
          team: '271344',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/8.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fb5',
          name: 'Ishan Kishan',
          position: 'WicketKeeper',
          team: '271344',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/13.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fb6',
          name: 'Piyush Chawla',
          position: 'Bowler',
          team: '271344',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/19.jpg'
        }
      ]
    },
    {
      id: '271345',
      name: 'RCB',
      players: [
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fc1',
          name: 'Virat Kohli',
          position: 'Batsman',
          team: '271345',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/9.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fc2',
          name: 'Glenn Maxwell',
          position: 'All-Rounder',
          team: '271345',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/10.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fc3',
          name: 'Faf du Plessis',
          position: 'Batsman',
          team: '271345',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/14.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fc4',
          name: 'Mohammed Siraj',
          position: 'Bowler',
          team: '271345',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/15.jpg'
        },
        {
          id: '18cd8c4b-b27a-4741-92bf-95af93806fc5',
          name: 'Dinesh Karthik',
          position: 'WicketKeeper',
          team: '271345',
          profilePictureUrl: 'https://randomuser.me/api/portraits/men/16.jpg'
        }
      ]
    }
  ]
};

export const teamReducer = createReducer(
  initialState,

  // Add new team
  on(addTeam, (state, { team }) => ({
    ...state,
    teams: [...state.teams, team],
  })),

  // Delete one team
  on(deleteTeam, (state, { id }) => ({
    ...state,
    teams: state.teams.filter(team => team.id !== id),
  })),

  // Delete all teams
  on(deleteAllTeams, state => ({
    ...state,
    teams: []
  })),

  // Add player to a team
  on(addPlayer, (state, { teamId, player }) => ({
    ...state,
    teams: state.teams.map(team =>
      team.id === teamId
        ? { ...team, players: [...(team.players || []), player] }
        : team
    )
  })),

  // Update player in a team
  on(updatePlayer, (state, { teamId, player }) => ({
    ...state,
    teams: state.teams.map(team =>
      team.id === teamId
        ? {
            ...team,
            players: (team.players || []).map(p =>
              p.id === player.id ? { ...p, ...player } : p
            )
          }
        : team
    )
  })),

  // Delete player from a team
  on(deletePlayer, (state, { teamId, playerId }) => ({
    ...state,
    teams: state.teams.map(team =>
      team.id === teamId
        ? {
            ...team,
            players: (team.players || []).filter(p => p.id !== playerId)
          }
        : team
    )
  })),

  // Delete all players from a team
  on(deleteAllPlayers, (state, { teamId }) => ({
    ...state,
    teams: state.teams.map(team =>
      team.id === teamId ? { ...team, players: [] } : team
    )
  }))
);
