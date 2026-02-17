import { Player } from './teamManager';

function generateMarketPlayer(position: string, overall: number): Player & { price: number } {
  const firstNames = ['Leo', 'Marco', 'David', 'Luis', 'Carlos', 'Andre', 'Paulo', 'Diego', 'Juan', 'Pedro'];
  const lastNames = ['Silva', 'Santos', 'Costa', 'Pereira', 'Oliveira', 'Fernandez', 'Lopez', 'Gonzalez', 'Torres', 'Ramirez'];

  return {
    id: Math.random().toString(36).substr(2, 9),
    name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
    position,
    overall,
    pace: Math.min(99, overall + Math.floor(Math.random() * 10) - 5),
    shooting: Math.min(99, overall + Math.floor(Math.random() * 10) - 5),
    passing: Math.min(99, overall + Math.floor(Math.random() * 10) - 5),
    defense: Math.min(99, overall + Math.floor(Math.random() * 10) - 5),
    price: overall * 1000 + Math.floor(Math.random() * 5000),
  };
}

export function getTransferMarket(): (Player & { price: number })[] {
  return [
    generateMarketPlayer('GK', 78),
    generateMarketPlayer('DEF', 75),
    generateMarketPlayer('DEF', 77),
    generateMarketPlayer('MID', 79),
    generateMarketPlayer('MID', 76),
    generateMarketPlayer('FWD', 80),
    generateMarketPlayer('FWD', 78),
  ];
}
