export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  year: string;
}

export interface GameMap {
  id: string;
  name: string;
  description: string;
  image: string;
  keyLocations: string[];
}

export const CHARACTERS: Character[] = [
  {
    id: 'adam',
    name: 'Adam (Primis)',
    role: 'The Original',
    description: 'The first male character in Free Fire. No special abilities, just pure skill and nostalgia.',
    image: 'https://picsum.photos/seed/ff-adam/400/600',
    year: '2017'
  },
  {
    id: 'eve',
    name: 'Eve (Nulla)',
    role: 'The Pioneer',
    description: 'The first female character. Like Adam, she represents the raw beginning of the battle royale.',
    image: 'https://picsum.photos/seed/ff-eve/400/600',
    year: '2017'
  },
  {
    id: 'andrew',
    name: 'Andrew',
    role: 'Police Officer',
    description: 'One of the earliest characters with an ability: Armor Specialist. He was a staple in every squad.',
    image: 'https://picsum.photos/seed/ff-andrew/400/600',
    year: '2018'
  },
  {
    id: 'kelly',
    name: 'Kelly',
    role: 'Sprinter',
    description: 'The queen of speed. Her Dash ability made her the most popular choice for aggressive players.',
    image: 'https://picsum.photos/seed/ff-kelly/400/600',
    year: '2018'
  }
];

export const MAPS: GameMap[] = [
  {
    id: 'bermuda-classic',
    name: 'Bermuda (Classic)',
    description: 'The legendary map where it all started. Remember the old Peak and the simple textures?',
    image: 'https://picsum.photos/seed/ff-bermuda/800/400',
    keyLocations: ['Peak', 'Pochinok', 'Bimasakti Strip', 'Mill']
  },
  {
    id: 'purgatory',
    name: 'Purgatory',
    description: 'The second map introduced. Known for its zip lines and hilly terrain.',
    image: 'https://picsum.photos/seed/ff-purgatory/800/400',
    keyLocations: ['Brasilia', 'Central', 'Mt. Villa']
  }
];
