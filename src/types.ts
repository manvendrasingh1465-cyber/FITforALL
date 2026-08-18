export type ScreenName = 
  | 'FitForAll | Home'
  | 'FitForAll | Personalization Quiz'
  | 'FitForAll | Explore Workouts'
  | 'FitForAll | Explore Exercises'
  | 'FitForAll | Nutrition'
  | 'FitForAll | Profile'
  | 'FitForAll | Learn'
  | 'FitForAll | Community'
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

export interface SetInfo {
  setNumber: number;
  reps?: string | number;
  weight?: string | number;
  time?: string | number; // duration-based sets
}

export interface Exercise {
  name: string;
  repsSets: string;
  focus: string;
  description: string;
  category?: string; // Strength, Mobility, Core, etc.
  sets?: SetInfo[]; // set-wise configuration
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

export interface MealItem {
  id: string;
  name: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface UserProfile {
  name: string;
  age: string;
  weight: string;
  targetWeight: string;
  fitnessLevel: string;
  primaryGoal: string;
}

export interface WorkoutSession {
  id: string;
  workoutName: string;
  duration: number;
  caloriesBurned: number;
  date: string;
}

export interface PostComment {
  id: string;
  userName: string;
  text: string;
  timestamp: string;
}

export interface CommunityPost {
  id: string;
  userName: string;
  userAvatar: string;
  category: 'Motivation' | 'Workout Log' | 'Diet Tip' | 'Question';
  content: string;
  likes: number;
  hasLiked?: boolean;
  comments: PostComment[];
  timestamp: string;
}



