import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Play, Trophy } from 'lucide-react';
import { getCareerProgress, initializeCareer, playCareerMatch } from '@/data/career/scheduler';
import { setMatchConfig } from '@/data/storage/localProfileStore';

export default function CareerPage() {
  const navigate = useNavigate();
  const [career, setCareer] = useState(getCareerProgress());

  useEffect(() => {
    if (!career) {
      initializeCareer();
      setCareer(getCareerProgress());
    }
  }, [career]);

  if (!career) {
    return null;
  }

  const nextFixture = career.fixtures.find((f) => !f.played);
  const standings = [...career.standings].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    const gdA = a.goalsFor - a.goalsAgainst;
    const gdB = b.goalsFor - b.goalsAgainst;
    if (gdB !== gdA) return gdB - gdA;
    return b.goalsFor - a.goalsFor;
  });

  const handlePlayNextMatch = () => {
    if (nextFixture) {
      setMatchConfig({
        mode: 'ai',
        difficulty: 'medium',
        matchLength: 5,
        source: 'career',
        fixtureId: nextFixture.id,
      });
      navigate({ to: '/match' });
    }
  };

  return (
    <div className="container max-w-6xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Career Mode</h1>
        <p className="text-muted-foreground text-lg">Season {career.season} - {career.competition}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Matches Played</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary">
              {career.fixtures.filter((f) => f.played).length} / {career.fixtures.length}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Your Position</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-chart-1">
              #{standings.findIndex((s) => s.team === 'Your Team') + 1}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Points</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-chart-2">
              {standings.find((s) => s.team === 'Your Team')?.points || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {nextFixture && (
        <Card className="mb-8 bg-gradient-to-r from-primary/10 to-chart-1/10 border-primary/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="h-5 w-5" />
              Next Match
            </CardTitle>
            <CardDescription>Match {career.fixtures.filter((f) => f.played).length + 1}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className="text-xl font-semibold">{nextFixture.homeTeam}</div>
              <div className="text-muted-foreground">vs</div>
              <div className="text-xl font-semibold">{nextFixture.awayTeam}</div>
            </div>
            <Button size="lg" className="w-full" onClick={handlePlayNextMatch}>
              <Play className="mr-2 h-5 w-5" />
              Play Match
            </Button>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="standings" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="standings">Standings</TabsTrigger>
          <TabsTrigger value="fixtures">Fixtures</TabsTrigger>
        </TabsList>

        <TabsContent value="standings">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>League Standings</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Team</TableHead>
                    <TableHead className="text-center">P</TableHead>
                    <TableHead className="text-center">W</TableHead>
                    <TableHead className="text-center">D</TableHead>
                    <TableHead className="text-center">L</TableHead>
                    <TableHead className="text-center">GF</TableHead>
                    <TableHead className="text-center">GA</TableHead>
                    <TableHead className="text-center">GD</TableHead>
                    <TableHead className="text-center">Pts</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {standings.map((team, index) => (
                    <TableRow
                      key={team.team}
                      className={team.team === 'Your Team' ? 'bg-primary/10 font-semibold' : ''}
                    >
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{team.team}</TableCell>
                      <TableCell className="text-center">{team.played}</TableCell>
                      <TableCell className="text-center">{team.won}</TableCell>
                      <TableCell className="text-center">{team.drawn}</TableCell>
                      <TableCell className="text-center">{team.lost}</TableCell>
                      <TableCell className="text-center">{team.goalsFor}</TableCell>
                      <TableCell className="text-center">{team.goalsAgainst}</TableCell>
                      <TableCell className="text-center">{team.goalsFor - team.goalsAgainst}</TableCell>
                      <TableCell className="text-center font-bold">{team.points}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fixtures">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Fixtures & Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {career.fixtures.map((fixture, index) => (
                  <div
                    key={fixture.id}
                    className={`p-4 rounded-lg border ${
                      fixture.played ? 'bg-muted/30' : 'bg-accent/20 border-primary/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-semibold">{fixture.homeTeam}</div>
                      </div>
                      <div className="px-4 text-center">
                        {fixture.played ? (
                          <div className="text-lg font-bold">
                            {fixture.homeScore} - {fixture.awayScore}
                          </div>
                        ) : (
                          <div className="text-muted-foreground">vs</div>
                        )}
                      </div>
                      <div className="flex-1 text-right">
                        <div className="font-semibold">{fixture.awayTeam}</div>
                      </div>
                    </div>
                    {!fixture.played && (
                      <Badge variant="outline" className="mt-2">
                        Match {index + 1}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
