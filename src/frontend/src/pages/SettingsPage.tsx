import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { getAudioSettings, updateAudioSettings } from '@/data/storage/localProfileStore';
import { Volume2, Music } from 'lucide-react';

export default function SettingsPage() {
  const [settings, setSettings] = useState(getAudioSettings());

  const handleMusicToggle = (enabled: boolean) => {
    updateAudioSettings({ ...settings, musicEnabled: enabled });
    setSettings(getAudioSettings());
  };

  const handleSfxToggle = (enabled: boolean) => {
    updateAudioSettings({ ...settings, sfxEnabled: enabled });
    setSettings(getAudioSettings());
  };

  const handleMusicVolumeChange = (value: number[]) => {
    updateAudioSettings({ ...settings, musicVolume: value[0] });
    setSettings(getAudioSettings());
  };

  const handleSfxVolumeChange = (value: number[]) => {
    updateAudioSettings({ ...settings, sfxVolume: value[0] });
    setSettings(getAudioSettings());
  };

  return (
    <div className="container max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground text-lg">Configure your game preferences</p>
      </div>

      <div className="space-y-6">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music className="h-5 w-5" />
              Music
            </CardTitle>
            <CardDescription>Control background music settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="music-toggle" className="cursor-pointer">
                Enable Music
              </Label>
              <Switch
                id="music-toggle"
                checked={settings.musicEnabled}
                onCheckedChange={handleMusicToggle}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="music-volume">Music Volume</Label>
              <div className="flex items-center gap-4">
                <Slider
                  id="music-volume"
                  min={0}
                  max={100}
                  step={1}
                  value={[settings.musicVolume]}
                  onValueChange={handleMusicVolumeChange}
                  disabled={!settings.musicEnabled}
                  className="flex-1"
                />
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {settings.musicVolume}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Volume2 className="h-5 w-5" />
              Sound Effects
            </CardTitle>
            <CardDescription>Control game sound effects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="sfx-toggle" className="cursor-pointer">
                Enable Sound Effects
              </Label>
              <Switch
                id="sfx-toggle"
                checked={settings.sfxEnabled}
                onCheckedChange={handleSfxToggle}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sfx-volume">SFX Volume</Label>
              <div className="flex items-center gap-4">
                <Slider
                  id="sfx-volume"
                  min={0}
                  max={100}
                  step={1}
                  value={[settings.sfxVolume]}
                  onValueChange={handleSfxVolumeChange}
                  disabled={!settings.sfxEnabled}
                  className="flex-1"
                />
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {settings.sfxVolume}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>About</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>Pocket Pitch - Browser-based 3D Soccer Game</p>
            <p>Version 1.0.0</p>
            <p>Offline-first gameplay with same-device multiplayer</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
