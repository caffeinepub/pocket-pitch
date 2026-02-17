import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getCustomization, updateKitColors, updateKitPattern, updatePitchTheme } from '@/data/customization/customizationManager';
import { KIT_PATTERNS, PITCH_THEMES } from '@/data/customization/presets';
import { toast } from 'sonner';

export default function CustomizationPage() {
  const [customization, setCustomization] = useState(getCustomization());

  const handlePrimaryColorChange = (color: string) => {
    updateKitColors(color, customization.kit.secondaryColor);
    setCustomization(getCustomization());
    toast.success('Kit colors updated');
  };

  const handleSecondaryColorChange = (color: string) => {
    updateKitColors(customization.kit.primaryColor, color);
    setCustomization(getCustomization());
    toast.success('Kit colors updated');
  };

  const handlePatternChange = (pattern: string) => {
    updateKitPattern(pattern);
    setCustomization(getCustomization());
    toast.success('Kit pattern updated');
  };

  const handlePitchThemeChange = (theme: string) => {
    updatePitchTheme(theme);
    setCustomization(getCustomization());
    toast.success('Pitch theme updated');
  };

  const colorOptions = [
    { name: 'Red', value: '#ef4444' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Green', value: '#22c55e' },
    { name: 'Yellow', value: '#eab308' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Cyan', value: '#06b6d4' },
    { name: 'White', value: '#ffffff' },
    { name: 'Black', value: '#000000' },
  ];

  return (
    <div className="container max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Customization</h1>
        <p className="text-muted-foreground text-lg">Personalize your team's appearance</p>
      </div>

      <Tabs defaultValue="kit" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="kit">Kit Design</TabsTrigger>
          <TabsTrigger value="pitch">Pitch Theme</TabsTrigger>
        </TabsList>

        <TabsContent value="kit">
          <div className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Kit Colors</CardTitle>
                <CardDescription>Choose your team's primary and secondary colors</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Primary Color</Label>
                  <div className="grid grid-cols-5 gap-3">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => handlePrimaryColorChange(color.value)}
                        className={`h-16 rounded-lg border-2 transition-all hover:scale-105 ${
                          customization.kit.primaryColor === color.value
                            ? 'border-primary ring-2 ring-primary ring-offset-2'
                            : 'border-border/50'
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Secondary Color</Label>
                  <div className="grid grid-cols-5 gap-3">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => handleSecondaryColorChange(color.value)}
                        className={`h-16 rounded-lg border-2 transition-all hover:scale-105 ${
                          customization.kit.secondaryColor === color.value
                            ? 'border-primary ring-2 ring-primary ring-offset-2'
                            : 'border-border/50'
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Kit Pattern</CardTitle>
                <CardDescription>Select a pattern style for your kit</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(KIT_PATTERNS).map(([id, pattern]) => (
                    <button
                      key={id}
                      onClick={() => handlePatternChange(id)}
                      className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                        customization.kit.pattern === id
                          ? 'border-primary bg-primary/10'
                          : 'border-border/50 hover:border-primary/50'
                      }`}
                    >
                      <div className="aspect-square mb-2 rounded bg-gradient-to-br from-muted to-muted-foreground/20" />
                      <div className="text-sm font-medium text-center">{pattern.name}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center p-8">
                  <div
                    className="w-32 h-40 rounded-lg shadow-lg"
                    style={{
                      backgroundColor: customization.kit.primaryColor,
                      backgroundImage:
                        customization.kit.pattern === 'stripes'
                          ? `repeating-linear-gradient(90deg, ${customization.kit.primaryColor}, ${customization.kit.primaryColor} 10px, ${customization.kit.secondaryColor} 10px, ${customization.kit.secondaryColor} 20px)`
                          : customization.kit.pattern === 'hoops'
                          ? `repeating-linear-gradient(0deg, ${customization.kit.primaryColor}, ${customization.kit.primaryColor} 15px, ${customization.kit.secondaryColor} 15px, ${customization.kit.secondaryColor} 30px)`
                          : customization.kit.pattern === 'diagonal'
                          ? `repeating-linear-gradient(45deg, ${customization.kit.primaryColor}, ${customization.kit.primaryColor} 10px, ${customization.kit.secondaryColor} 10px, ${customization.kit.secondaryColor} 20px)`
                          : customization.kit.primaryColor,
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pitch">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Pitch Theme</CardTitle>
              <CardDescription>Customize your stadium's appearance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(PITCH_THEMES).map(([id, theme]) => (
                  <button
                    key={id}
                    onClick={() => handlePitchThemeChange(id)}
                    className={`p-6 rounded-lg border-2 transition-all hover:scale-105 text-left ${
                      customization.pitch.theme === id
                        ? 'border-primary bg-primary/10'
                        : 'border-border/50 hover:border-primary/50'
                    }`}
                  >
                    <div className="font-semibold mb-2">{theme.name}</div>
                    <div className="text-sm text-muted-foreground mb-3">{theme.description}</div>
                    <div className="flex gap-2">
                      {theme.colors.map((color, i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
