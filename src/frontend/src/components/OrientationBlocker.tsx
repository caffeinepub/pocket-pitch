import { useLandscapeLock } from '@/hooks/useLandscapeLock';
import { RotateCw } from 'lucide-react';

export default function OrientationBlocker() {
  const { isPortrait } = useLandscapeLock();

  if (!isPortrait) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black pointer-events-auto">
      <div className="text-center px-8">
        <RotateCw className="h-24 w-24 text-white mx-auto mb-6 animate-pulse" />
        <h2 className="text-2xl font-bold text-white mb-4">
          Please Rotate Your Device
        </h2>
        <p className="text-white/80 text-lg">
          This game is best experienced in landscape mode
        </p>
      </div>
    </div>
  );
}
