import { DifficultyLevel, OrigamiCategory } from '@/types';

export const DIFFICULTY_CONFIG: Record<
  DifficultyLevel,
  { label: string; color: string; bg: string }
> = {
  BEGINNER: { label: 'Beginner', color: '#2e7d32', bg: '#e8f5e9' },
  EASY: { label: 'Easy', color: '#1565c0', bg: '#e3f2fd' },
  INTERMEDIATE: { label: 'Intermediate', color: '#e65100', bg: '#fff3e0' },
  ADVANCED: { label: 'Advanced', color: '#6a1b9a', bg: '#f3e5f5' },
  EXPERT: { label: 'Expert', color: '#b71c1c', bg: '#ffebee' },
};

export const CATEGORY_CONFIG: Record<
  OrigamiCategory,
  { label: string; emoji: string }
> = {
  ANIMALS: { label: 'Animals', emoji: '🐾' },
  BIRDS: { label: 'Birds', emoji: '🐦' },
  FLOWERS: { label: 'Flowers', emoji: '🌸' },
  GEOMETRIC: { label: 'Geometric', emoji: '📐' },
  MODULAR: { label: 'Modular', emoji: '🔷' },
  TRADITIONAL: { label: 'Traditional', emoji: '🎎' },
  SEASONAL: { label: 'Seasonal', emoji: '🍂' },
  VEHICLES: { label: 'Vehicles', emoji: '✈️' },
  PEOPLE: { label: 'People', emoji: '🧍' },
  FANTASY: { label: 'Fantasy', emoji: '🐉' },
};

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'popular', label: 'Most Popular' },
];

export function getYouTubeThumbnail(embedId: string) {
  return `https://img.youtube.com/vi/${embedId}/hqdefault.jpg`;
}

export function formatTime(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
