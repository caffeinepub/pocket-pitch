const STORAGE_KEY = 'pocket-pitch-profile';

interface MatchConfig {
  mode: 'pvp' | 'ai';
  difficulty?: 'easy' | 'medium' | 'hard';
  matchLength: number;
  source: 'quick-match' | 'career';
  fixtureId?: string;
}

interface AudioSettings {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  musicVolume: number;
  sfxVolume: number;
}

interface ProfileData {
  matchConfig?: MatchConfig;
  audioSettings: AudioSettings;
  team?: any;
  career?: any;
  customization?: any;
}

function getProfile(): ProfileData {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    audioSettings: {
      musicEnabled: true,
      sfxEnabled: true,
      musicVolume: 70,
      sfxVolume: 80,
    },
  };
}

function saveProfile(data: Partial<ProfileData>) {
  const current = getProfile();
  const updated = { ...current, ...data };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function setMatchConfig(config: MatchConfig) {
  saveProfile({ matchConfig: config });
}

export function getMatchConfig(): MatchConfig | null {
  return getProfile().matchConfig || null;
}

export function clearMatchConfig() {
  const profile = getProfile();
  delete profile.matchConfig;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export function getAudioSettings(): AudioSettings {
  return getProfile().audioSettings;
}

export function updateAudioSettings(settings: AudioSettings) {
  saveProfile({ audioSettings: settings });
}

export function saveTeam(team: any) {
  saveProfile({ team });
}

export function getTeamData() {
  return getProfile().team;
}

export function saveCareer(career: any) {
  saveProfile({ career });
}

export function getCareerData() {
  return getProfile().career;
}

export function saveCustomization(customization: any) {
  saveProfile({ customization });
}

export function getCustomizationData() {
  return getProfile().customization;
}
