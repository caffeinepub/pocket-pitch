import { saveCustomization, getCustomizationData } from '../storage/localProfileStore';

export interface Customization {
  kit: {
    primaryColor: string;
    secondaryColor: string;
    pattern: string;
  };
  pitch: {
    theme: string;
  };
}

function initializeCustomization(): Customization {
  return {
    kit: {
      primaryColor: '#3b82f6',
      secondaryColor: '#ffffff',
      pattern: 'solid',
    },
    pitch: {
      theme: 'classic',
    },
  };
}

export function getCustomization(): Customization {
  const stored = getCustomizationData();
  if (stored) {
    return stored;
  }
  const customization = initializeCustomization();
  saveCustomization(customization);
  return customization;
}

export function updateKitColors(primary: string, secondary: string) {
  const customization = getCustomization();
  customization.kit.primaryColor = primary;
  customization.kit.secondaryColor = secondary;
  saveCustomization(customization);
}

export function updateKitPattern(pattern: string) {
  const customization = getCustomization();
  customization.kit.pattern = pattern;
  saveCustomization(customization);
}

export function updatePitchTheme(theme: string) {
  const customization = getCustomization();
  customization.pitch.theme = theme;
  saveCustomization(customization);
}
