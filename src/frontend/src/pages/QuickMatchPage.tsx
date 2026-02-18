import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Play } from 'lucide-react';
import { setMatchConfig } from '@/data/storage/localProfileStore';

export default function QuickMatchPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'pvp' | 'ai'>('ai');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [matchLength, setMatchLength] = useState<'3' | '5' | '10'>('5');

  const handleStartMatch = () => {
    const length = parseInt(matchLength);
    
    if (!length || length <= 0) {
      console.error('Invalid match length');
      return;
    }

    setMatchConfig({
      mode,
      difficulty: mode === 'ai' ? difficulty : undefined,
      matchLength: length,
      source: 'quick-match',
    });
    navigate({ to: '/match' });
  };

  return (
    <div className="container max-w-2xl mx-auto px-4 py-12">
      <Card className="bg-card/80 backdrop-blur-sm border-border/50">
        <CardHeader>
          <CardTitle className="text-3xl">Quick Match Setup</CardTitle>
          <CardDescription className="text-base">
            Configure your match settings and jump into the action
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <Label className="text-lg font-semibold">Game Mode</Label>
            <RadioGroup value={mode} onValueChange={(v) => setMode(v as 'pvp' | 'ai')}>
              <div className="flex items-center space-x-3 p-4 rounded-lg border border-border/50 hover:bg-accent/50 transition-colors cursor-pointer">
                <RadioGroupItem value="ai" id="ai" />
                <Label htmlFor="ai" className="flex-1 cursor-pointer">
                  <div className="font-semibold">Player vs AI</div>
                  <div className="text-sm text-muted-foreground">
                    Challenge the computer opponent
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-lg border border-border/50 hover:bg-accent/50 transition-colors cursor-pointer">
                <RadioGroupItem value="pvp" id="pvp" />
                <Label htmlFor="pvp" className="flex-1 cursor-pointer">
                  <div className="font-semibold">Player vs Player</div>
                  <div className="text-sm text-muted-foreground">
                    Play with a friend on the same device
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {mode === 'ai' && (
            <div className="space-y-4">
              <Label htmlFor="difficulty" className="text-lg font-semibold">
                AI Difficulty
              </Label>
              <Select value={difficulty} onValueChange={(v) => setDifficulty(v as any)}>
                <SelectTrigger id="difficulty" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy - Beginner friendly</SelectItem>
                  <SelectItem value="medium">Medium - Balanced challenge</SelectItem>
                  <SelectItem value="hard">Hard - Expert level</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-4">
            <Label htmlFor="length" className="text-lg font-semibold">
              Match Length
            </Label>
            <Select value={matchLength} onValueChange={(v) => setMatchLength(v as any)}>
              <SelectTrigger id="length" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3 minutes - Quick game</SelectItem>
                <SelectItem value="5">5 minutes - Standard</SelectItem>
                <SelectItem value="10">10 minutes - Extended</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button size="lg" className="w-full" onClick={handleStartMatch}>
            <Play className="mr-2 h-5 w-5" />
            Start Match
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
