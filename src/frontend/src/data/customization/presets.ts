export interface KitPattern {
  name: string;
  id: string;
}

export interface PitchTheme {
  name: string;
  description: string;
  colors: string[];
}

export const KIT_PATTERNS: Record<string, KitPattern> = {
  solid: { name: 'Solid', id: 'solid' },
  stripes: { name: 'Stripes', id: 'stripes' },
  hoops: { name: 'Hoops', id: 'hoops' },
  diagonal: { name: 'Diagonal', id: 'diagonal' },
};

export const PITCH_THEMES: Record<string, PitchTheme> = {
  classic: {
    name: 'Classic Green',
    description: 'Traditional grass pitch',
    colors: ['#2d5016', '#3a6b1f', '#4a8028'],
  },
  modern: {
    name: 'Modern Blue',
    description: 'Contemporary stadium look',
    colors: ['#1e3a5f', '#2563eb', '#60a5fa'],
  },
  sunset: {
    name: 'Sunset Orange',
    description: 'Warm evening atmosphere',
    colors: ['#7c2d12', '#ea580c', '#fb923c'],
  },
  night: {
    name: 'Night Mode',
    description: 'Under the lights',
    colors: ['#0f172a', '#1e293b', '#334155'],
  },
};
