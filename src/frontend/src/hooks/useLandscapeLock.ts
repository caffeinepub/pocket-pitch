import { useState, useEffect } from 'react';

export function useLandscapeLock() {
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      const isPortraitMode = window.matchMedia('(orientation: portrait)').matches;
      setIsPortrait(isPortraitMode);
    };

    checkOrientation();

    const mediaQuery = window.matchMedia('(orientation: portrait)');
    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      setIsPortrait(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      mediaQuery.addListener(handleChange as any);
    }

    window.addEventListener('resize', checkOrientation);

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.removeListener(handleChange as any);
      }
      window.removeEventListener('resize', checkOrientation);
    };
  }, []);

  return { isPortrait };
}
