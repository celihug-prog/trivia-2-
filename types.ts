
export enum Category {
  GEOGRAPHY = 'Geografía',
  ENTERTAINMENT = 'Entretenimiento',
  HISTORY = 'Historia',
  ART = 'Arte y Literatura',
  SCIENCE = 'Ciencia y Naturaleza',
  SPORTS = 'Deportes'
}

export const CategoryColors: Record<Category, string> = {
  [Category.GEOGRAPHY]: '#3b82f6', // Blue
  [Category.ENTERTAINMENT]: '#ec4899', // Pink
  [Category.HISTORY]: '#eab308', // Yellow
  [Category.ART]: '#a855f7', // Purple/Brown
  [Category.SCIENCE]: '#22c55e', // Green
  [Category.SPORTS]: '#f97316' // Orange
};

export interface Player {
  id: number;
  name: string;
  color: string;
  position: number;
  score: number;
  collectedCategories: Category[];
}

export interface Question {
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  category: Category;
}

export type GameState = 'setup' | 'playing' | 'winner';
