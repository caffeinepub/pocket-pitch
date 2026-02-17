import { saveCareer, getCareerData } from '../storage/localProfileStore';

export interface Fixture {
  id: string;
  homeTeam: string;
  awayTeam: string;
  played: boolean;
  homeScore?: number;
  awayScore?: number;
}

export interface Standing {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
}

export interface Career {
  season: number;
  competition: string;
  fixtures: Fixture[];
  standings: Standing[];
}

const TEAMS = ['Your Team', 'Red Stars', 'Blue Eagles', 'Green Lions', 'Yellow Tigers', 'Purple Dragons'];

function generateFixtures(): Fixture[] {
  const fixtures: Fixture[] = [];
  const teams = [...TEAMS];

  for (let i = 0; i < teams.length; i++) {
    for (let j = i + 1; j < teams.length; j++) {
      fixtures.push({
        id: Math.random().toString(36).substr(2, 9),
        homeTeam: teams[i],
        awayTeam: teams[j],
        played: false,
      });
    }
  }

  return fixtures.sort(() => Math.random() - 0.5);
}

function initializeStandings(): Standing[] {
  return TEAMS.map((team) => ({
    team,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    points: 0,
  }));
}

export function initializeCareer() {
  const career: Career = {
    season: 1,
    competition: 'Premier League',
    fixtures: generateFixtures(),
    standings: initializeStandings(),
  };
  saveCareer(career);
}

export function getCareerProgress(): Career | null {
  return getCareerData();
}

export function recordCareerResult(fixtureId: string, homeScore: number, awayScore: number) {
  const career = getCareerProgress();
  if (!career) return;

  const fixture = career.fixtures.find((f) => f.id === fixtureId);
  if (!fixture || fixture.played) return;

  fixture.played = true;
  fixture.homeScore = homeScore;
  fixture.awayScore = awayScore;

  const homeStanding = career.standings.find((s) => s.team === fixture.homeTeam);
  const awayStanding = career.standings.find((s) => s.team === fixture.awayTeam);

  if (homeStanding && awayStanding) {
    homeStanding.played++;
    awayStanding.played++;
    homeStanding.goalsFor += homeScore;
    homeStanding.goalsAgainst += awayScore;
    awayStanding.goalsFor += awayScore;
    awayStanding.goalsAgainst += homeScore;

    if (homeScore > awayScore) {
      homeStanding.won++;
      homeStanding.points += 3;
      awayStanding.lost++;
    } else if (awayScore > homeScore) {
      awayStanding.won++;
      awayStanding.points += 3;
      homeStanding.lost++;
    } else {
      homeStanding.drawn++;
      awayStanding.drawn++;
      homeStanding.points++;
      awayStanding.points++;
    }
  }

  saveCareer(career);
}

export function playCareerMatch(fixtureId: string) {
  // Match config is set in CareerPage
}
