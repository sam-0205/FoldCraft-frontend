export type DifficultyLevel = 'BEGINNER' | 'EASY' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';
export type OrigamiCategory =
  | 'ANIMALS'
  | 'BIRDS'
  | 'FLOWERS'
  | 'GEOMETRIC'
  | 'MODULAR'
  | 'TRADITIONAL'
  | 'SEASONAL'
  | 'VEHICLES'
  | 'PEOPLE'
  | 'FANTASY';

export interface OrigamiStep {
  title: string;
  description: string;
  imageUrl?: string;
}

export interface Origami {
  id: number;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  category: OrigamiCategory;
  imageUrl?: string;
  thumbnailUrl?: string;
  youtubeUrl?: string;
  youtubeEmbedId?: string;
  stepsCount?: number;
  estimatedTimeMinutes?: number;
  tags?: string[];
  steps?: OrigamiStep[];
  paperSize?: string;
  paperType?: string;
  isFeatured: boolean;
  viewCount: number;
  createdAt: string;
  isFavorited?: boolean;
  isCompleted?: boolean;
}

export interface User {
  id: number;
  username: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: User;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
}

export interface ApiError {
  message: string;
  status: number;
  details?: Record<string, string>;
}
