export interface Player {
  id: string;
  name: string;
  position: string;
  team: string;
  profilePictureUrl?: string;
  isCaptain?: boolean;
  isViceCaptain?: boolean;
}


export interface Team {
  id: string;
  name: string;
  players?: Player[]
}
