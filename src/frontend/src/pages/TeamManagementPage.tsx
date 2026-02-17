import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Users, TrendingUp, DollarSign } from 'lucide-react';
import { getTeam, updateFormation, trainPlayer, buyPlayer, sellPlayer } from '@/data/team/teamManager';
import { getTransferMarket } from '@/data/team/transferMarket';
import { FORMATIONS } from '@/data/team/formation';
import { toast } from 'sonner';

export default function TeamManagementPage() {
  const [team, setTeam] = useState(getTeam());
  const [market, setMarket] = useState(getTransferMarket());
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null);
  const [transferDialog, setTransferDialog] = useState(false);

  const refreshTeam = () => {
    setTeam(getTeam());
    setMarket(getTransferMarket());
  };

  const handleFormationChange = (formationId: string) => {
    updateFormation(formationId);
    refreshTeam();
    toast.success('Formation updated');
  };

  const handleTrain = (playerId: string) => {
    trainPlayer(playerId);
    refreshTeam();
    toast.success('Player trained successfully');
  };

  const handleBuy = (playerId: string) => {
    const success = buyPlayer(playerId);
    if (success) {
      refreshTeam();
      setTransferDialog(false);
      toast.success('Player signed successfully');
    } else {
      toast.error('Insufficient budget');
    }
  };

  const handleSell = (playerId: string) => {
    sellPlayer(playerId);
    refreshTeam();
    toast.success('Player sold');
  };

  return (
    <div className="container max-w-6xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Team Management</h1>
        <p className="text-muted-foreground text-lg">Build and train your squad</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Squad Size</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{team.squad.length} / 16</div>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${team.budget.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Formation</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Select value={team.formation} onValueChange={handleFormationChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(FORMATIONS).map(([id, formation]) => (
                  <SelectItem key={id} value={id}>
                    {formation.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="squad" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="squad">Squad</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
          <TabsTrigger value="transfers">Transfers</TabsTrigger>
        </TabsList>

        <TabsContent value="squad">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Your Squad</CardTitle>
              <CardDescription>Manage your players and formation</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead className="text-center">Overall</TableHead>
                    <TableHead className="text-center">Pace</TableHead>
                    <TableHead className="text-center">Shooting</TableHead>
                    <TableHead className="text-center">Passing</TableHead>
                    <TableHead className="text-center">Defense</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {team.squad.map((player) => (
                    <TableRow key={player.id}>
                      <TableCell className="font-medium">{player.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{player.position}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge>{player.overall}</Badge>
                      </TableCell>
                      <TableCell className="text-center">{player.pace}</TableCell>
                      <TableCell className="text-center">{player.shooting}</TableCell>
                      <TableCell className="text-center">{player.passing}</TableCell>
                      <TableCell className="text-center">{player.defense}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="training">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Training Center</CardTitle>
              <CardDescription>Improve your players' skills</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {team.squad.map((player) => (
                  <div key={player.id} className="p-4 rounded-lg border border-border/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{player.name}</div>
                        <div className="text-sm text-muted-foreground">{player.position}</div>
                      </div>
                      <Badge variant="secondary">Overall: {player.overall}</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Pace</div>
                        <Progress value={player.pace} className="h-2" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Shooting</div>
                        <Progress value={player.shooting} className="h-2" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Passing</div>
                        <Progress value={player.passing} className="h-2" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Defense</div>
                        <Progress value={player.defense} className="h-2" />
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={() => handleTrain(player.id)}
                      disabled={player.overall >= 99}
                    >
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Train Player
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transfers">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Transfer Market</CardTitle>
              <CardDescription>Buy and sell players</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="buy">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="buy">Available Players</TabsTrigger>
                  <TabsTrigger value="sell">Sell Players</TabsTrigger>
                </TabsList>

                <TabsContent value="buy">
                  <div className="space-y-3">
                    {market.map((player) => (
                      <div
                        key={player.id}
                        className="p-4 rounded-lg border border-border/50 flex items-center justify-between"
                      >
                        <div>
                          <div className="font-semibold">{player.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {player.position} • Overall: {player.overall}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="font-bold text-primary">${player.price.toLocaleString()}</div>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleBuy(player.id)}
                            disabled={team.budget < player.price || team.squad.length >= 16}
                          >
                            Sign
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="sell">
                  <div className="space-y-3">
                    {team.squad.map((player) => (
                      <div
                        key={player.id}
                        className="p-4 rounded-lg border border-border/50 flex items-center justify-between"
                      >
                        <div>
                          <div className="font-semibold">{player.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {player.position} • Overall: {player.overall}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="font-bold text-chart-2">
                              ${Math.floor(player.overall * 1000).toLocaleString()}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleSell(player.id)}
                            disabled={team.squad.length <= 11}
                          >
                            Sell
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
