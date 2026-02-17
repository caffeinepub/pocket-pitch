import { saveTeam, getTeamData } from '../storage/localProfileStore';
import { FORMATIONS } from './formation';
import { getTransferMarket } from './transferMarket';

export interface Player {
  id: string;
  name: string;
  position: string;
  overall: number;
  pace: number;
  shooting: number;
  passing: number;
  defense: number;
}

export interface Team {
  squad: Player[];
  formation: string;
  budget: number;
}

function generatePlayer(position: string, overall: number): Player {
  const firstNames = ['Alex', 'Jordan', 'Sam', 'Chris', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Jamie', 'Avery'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];

  return {
    id: Math.random().toString(36).substr(2, 9),
    name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
    position,
    overall,
    pace: Math.min(99, overall + Math.floor(Math.random() * 10) - 5),
    shooting: Math.min(99, overall + Math.floor(Math.random() * 10) - 5),
    passing: Math.min(99, overall + Math.floor(Math.random() * 10) - 5),
    defense: Math.min(99, overall + Math.floor(Math.random() * 10) - 5),
  };
}

function initializeTeam(): Team {
  const squad: Player[] = [
    generatePlayer('GK', 75),
    generatePlayer('DEF', 72),
    generatePlayer('DEF', 74),
    generatePlayer('DEF', 73),
    generatePlayer('DEF', 71),
    generatePlayer('MID', 76),
    generatePlayer('MID', 75),
    generatePlayer('MID', 77),
    generatePlayer('MID', 74),
    generatePlayer('FWD', 78),
    generatePlayer('FWD', 76),
  ];

  return {
    squad,
    formation: '4-4-2',
    budget: 50000,
  };
}

export function getTeam(): Team {
  const stored = getTeamData();
  if (stored) {
    return stored;
  }
  const team = initializeTeam();
  saveTeam(team);
  return team;
}

export function updateFormation(formationId: string) {
  const team = getTeam();
  team.formation = formationId;
  saveTeam(team);
}

export function trainPlayer(playerId: string) {
  const team = getTeam();
  const player = team.squad.find((p) => p.id === playerId);
  if (player && player.overall < 99) {
    player.overall = Math.min(99, player.overall + 1);
    player.pace = Math.min(99, player.pace + Math.floor(Math.random() * 2));
    player.shooting = Math.min(99, player.shooting + Math.floor(Math.random() * 2));
    player.passing = Math.min(99, player.passing + Math.floor(Math.random() * 2));
    player.defense = Math.min(99, player.defense + Math.floor(Math.random() * 2));
    saveTeam(team);
  }
}

export function buyPlayer(playerId: string): boolean {
  const team = getTeam();
  const market = getTransferMarket();
  const player = market.find((p: Player & { price: number }) => p.id === playerId);

  if (player && team.budget >= player.price && team.squad.length < 16) {
    team.squad.push(player);
    team.budget -= player.price;
    saveTeam(team);
    return true;
  }
  return false;
}

export function sellPlayer(playerId: string) {
  const team = getTeam();
  const playerIndex = team.squad.findIndex((p) => p.id === playerId);
  if (playerIndex !== -1 && team.squad.length > 11) {
    const player = team.squad[playerIndex];
    team.budget += Math.floor(player.overall * 1000);
    team.squad.splice(playerIndex, 1);
    saveTeam(team);
  }
}
