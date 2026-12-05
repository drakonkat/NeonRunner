import { AudioTrack } from '../types';
export const MUSIC_TRACKS: AudioTrack[] = [
  {
    id: 'THE_GRID',
    name: { en: 'The Grid', it: 'La Griglia' },
    bpm: 120,
    cost: 0,
    color: '#22d3ee' // Cyan
  },
  {
    id: 'NEON_CHASE',
    name: { en: 'Neon Chase', it: 'Neon Chase' },
    bpm: 140,
    cost: 500,
    color: '#f472b6' // Pink
  },
  {
    id: 'DATA_CORE',
    name: { en: 'Data Core', it: 'Data Core' },
    bpm: 100,
    cost: 1000,
    color: '#facc15' // Yellow
  },
  {
    id: 'ERROR_CODE',
    name: { en: 'Error Code', it: 'Codice Errore' },
    bpm: 160,
    cost: 2000,
    color: '#ef4444' // Red
  }
];
