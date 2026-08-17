export type ScreenName = 
  | 'FitForAll | Home'
  | 'FitForAll | Personalization Quiz'
  | 'FitForAll | Explore Workouts'
  | 'FitForAll | Dashboard';

export type TransitionType = 'none' | 'push' | 'push_back' | 'slide_up' | 'slide_down';

export interface QuizBaselineData {
  age: string;
  weight: string;
  height: string;
  goal?: string;
  experience?: string;
}

export interface WorkoutItem {
  id: string;
  title: string;
  duration: string;
  durationCategory: '< 15 min' | '15-30 min' | '30-45 min' | '45+ min';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  category: 'HIIT' | 'Strength' | 'Mobility' | 'Core' | 'Upper Body' | 'Lower Body' | 'Full Body' | 'Sports Conditioning';
  calories: number;
  image: string;
  isRecommended?: boolean;
  equipment: 'None (Bodyweight)' | 'Dumbbells' | 'Kettlebells' | 'Resistance Bands';
  exercises?: Exercise[];
}

export interface Exercise {
  name: string;
  repsSets: string;
  focus: string;
  description: string;
}

export interface SportItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  calories: number;
  duration: string;
  focusAreas: string[];
  exercises: Exercise[];
}

