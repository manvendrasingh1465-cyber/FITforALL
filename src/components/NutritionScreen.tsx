import React, { useState, useEffect } from 'react';
import { 
  Apple, 
  Dumbbell, 
  ListOrdered, 
  TrendingUp, 
  BookOpen, 
  Users, 
  Home as HomeIcon,
  Plus,
  Trash2,
  X,
  Flame,
  Sparkles,
  Check,
  Utensils
} from 'lucide-react';
import { ScreenName, TransitionType, MealItem } from '../types';

interface NutritionScreenProps {
  onNavigate: (screen: ScreenName, transition: TransitionType) => void;
}

type GoalType = 'Muscle Gain' | 'Fat Loss' | 'Balanced Diet';

interface GoalTarget {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

const goalTargets: Record<GoalType, GoalTarget> = {
  'Muscle Gain': { calories: 2600, protein: 160, carbs: 320, fats: 75 },
  'Fat Loss': { calories: 1700, protein: 140, carbs: 160, fats: 55 },
  'Balanced Diet': { calories: 2100, protein: 125, carbs: 240, fats: 65 }
};

interface SuggestedMeal {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  description: string;
}

const suggestedMeals: Record<GoalType, SuggestedMeal[]> = {
  'Muscle Gain': [
    { name: 'Peanut Butter Banana Oats', calories: 480, protein: 18, carbs: 65, fats: 16, description: 'Rolled oats cooked in whole milk, topped with sliced bananas, natural peanut butter, and chia seeds.' },
    { name: 'Double Breast Grilled Chicken Quinoa', calories: 650, protein: 55, carbs: 55, fats: 14, description: 'Lean breast chicken served with fluffy quinoa, roasted sweet potatoes, and organic olive oil.' },
    { name: 'Premium Beef & Jasmine Rice', calories: 720, protein: 48, carbs: 80, fats: 20, description: 'Lean ground beef sautéed with bell peppers, served over warm jasmine rice with avocado slices.' }
  ],
  'Fat Loss': [
    { name: 'Egg White Veggie Scramble', calories: 220, protein: 26, carbs: 8, fats: 6, description: 'Scrambled organic egg whites, fresh spinach, tomatoes, and low-fat cottage cheese on the side.' },
    { name: 'Zesty Lemon Baked Salmon', calories: 380, protein: 35, carbs: 12, fats: 18, description: 'Wild-caught salmon baked with garlic and lemon, served with grilled asparagus and baby broccoli.' },
    { name: 'High-Protein Turkey Lettuce Wraps', calories: 310, protein: 32, carbs: 15, fats: 8, description: 'Sautéed lean ground turkey with green onions, water chestnuts, wrapped in crisp romaine leaves.' }
  ],
  'Balanced Diet': [
    { name: 'Greek Yogurt Berry Parfait', calories: 290, protein: 20, carbs: 35, fats: 5, description: 'Strained plain Greek yogurt layered with organic blueberries, strawberries, and high-fiber granola.' },
    { name: 'Avocado Turkey Wrap', calories: 450, protein: 28, carbs: 42, fats: 15, description: 'Whole-wheat tortilla wrapped with lean turkey breast slices, fresh spinach, tomatoes, and ripe avocado.' },
    { name: 'Mediterranean Baked Tofu Salad', calories: 410, protein: 24, carbs: 38, fats: 12, description: 'Baked herb tofu tossed with mixed greens, cherry tomatoes, cucumbers, chickpeas, and tahini dressing.' }
  ]
};

export const NutritionScreen: React.FC<NutritionScreenProps> = ({ onNavigate }) => {
  const [profileName, setProfileName] = useState(() => {
    const saved = localStorage.getItem('fitforall_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name) return parsed.name;
      } catch (e) {}
    }
    return 'MANVENDRA';
  });

  useEffect(() => {
    const saved = localStorage.getItem('fitforall_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name) setProfileName(parsed.name);
      } catch (e) {}
    }
  }, []);

  const [selectedGoal, setSelectedGoal] = useState<GoalType>(() => {
    const saved = localStorage.getItem('fitforall_diet_goal');
    return (saved as GoalType) || 'Balanced Diet';
  });

  const [meals, setMeals] = useState<MealItem[]>(() => {
    const saved = localStorage.getItem('fitforall_logged_meals');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'm1', name: 'Oatmeal with Blueberries & Honey', mealType: 'Breakfast', calories: 350, protein: 12, carbs: 65, fats: 4 },
      { id: 'm2', name: 'Grilled Chicken Breast with Quinoa', mealType: 'Lunch', calories: 580, protein: 48, carbs: 52, fats: 12 },
      { id: 'm3', name: 'Whey Protein Shake with Banana', mealType: 'Snacks', calories: 260, protein: 30, carbs: 30, fats: 2 }
    ];
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [mealName, setMealName] = useState('');
  const [mealType, setMealType] = useState<MealItem['mealType']>('Breakfast');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fats, setFats] = useState('');

  useEffect(() => {
    localStorage.setItem('fitforall_diet_goal', selectedGoal);
  }, [selectedGoal]);

  useEffect(() => {
    localStorage.setItem('fitforall_logged_meals', JSON.stringify(meals));
  }, [meals]);

  const target = goalTargets[selectedGoal];

  // Calculate totals
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFats = meals.reduce((sum, m) => sum + m.fats, 0);

  const caloriesRemaining = Math.max(0, target.calories - totalCalories);
  const caloriesPercent = Math.min(100, (totalCalories / target.calories) * 100);

  const handleOpenAddModal = (type?: MealItem['mealType']) => {
    if (type) setMealType(type);
    setShowAddModal(true);
  };

  const handleSaveMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName.trim()) return;

    const newMeal: MealItem = {
      id: 'custom-' + Date.now(),
      name: mealName.trim(),
      mealType,
      calories: calories ? parseInt(calories, 10) : 0,
      protein: protein ? parseInt(protein, 10) : 0,
      carbs: carbs ? parseInt(carbs, 10) : 0,
      fats: fats ? parseInt(fats, 10) : 0
    };

    setMeals([...meals, newMeal]);

    // Reset Form
    setMealName('');
    setCalories('');
    setProtein('');
    setCarbs('');
    setFats('');
    setShowAddModal(false);
  };

  const handleDeleteMeal = (id: string) => {
    setMeals(meals.filter(m => m.id !== id));
  };

  const handleAddSuggestedMeal = (suggested: SuggestedMeal, type: MealItem['mealType']) => {
    const newMeal: MealItem = {
      id: 'suggested-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      name: suggested.name,
      mealType: type,
      calories: suggested.calories,
      protein: suggested.protein,
      carbs: suggested.carbs,
      fats: suggested.fats
    };
    setMeals([...meals, newMeal]);
  };

  const mealTypesList: MealItem['mealType'][] = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  return (
    <div id="nutrition-screen" className="min-h-screen bg-[#020617] text-slate-100 flex font-sans select-none pb-24 lg:pb-12">
      {/* Left Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-800 bg-slate-900 p-6 justify-between shrink-0 fixed top-0 bottom-0 left-0 z-20">
        <div className="space-y-8">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('FitForAll | Home', 'push_back')}
            className="text-2xl font-bold tracking-tight text-teal-400 cursor-pointer"
          >
            FitForAll
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {/* Workouts */}
            <a
              href="#workouts"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Explore Workouts', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <Dumbbell className="w-5 h-5" />
              <span>Workouts</span>
            </a>

            {/* Exercises */}
            <a
              href="#exercises"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Explore Exercises', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <ListOrdered className="w-5 h-5" />
              <span>Exercises</span>
            </a>

            {/* Nutrition (Active) */}
            <a
              href="#nutrition"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-teal-500 text-slate-950 font-bold text-sm transition-all shadow-[0_0_15px_rgba(45,212,191,0.2)] cursor-pointer"
            >
              <Apple className="w-5 h-5" />
              <span>Nutrition</span>
            </a>

            {/* Progress */}
            <a
              href="#progress"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Dashboard', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <TrendingUp className="w-5 h-5" />
              <span>Progress</span>
            </a>

            {/* Learn */}
            <a
              href="#learn"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Learn', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
              <span>Learn</span>
            </a>

            {/* Community */}
            <a
              href="#community"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Community', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <Users className="w-5 h-5" />
              <span>Community</span>
            </a>
          </nav>
        </div>

        {/* Bottom Profile Info */}
        <div 
          onClick={() => onNavigate('FitForAll | Profile', 'none')}
          className="pt-4 border-t border-slate-800 flex items-center gap-3 cursor-pointer hover:bg-slate-800/50 p-2.5 rounded-xl border border-transparent hover:border-slate-800 transition-all"
        >
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"
            alt={`${profileName} Avatar`}
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover border border-slate-700"
          />
          <div>
            <h4 className="text-sm font-bold text-slate-100 leading-tight truncate max-w-[120px]">{profileName}</h4>
            <p className="text-xs text-slate-400">Pro Member</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Top Header Bar */}
        <header className="w-full bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div 
            onClick={() => onNavigate('FitForAll | Home', 'push_back')}
            className="lg:hidden text-xl font-bold text-teal-400 cursor-pointer shrink-0"
          >
            FitForAll
          </div>

          <div className="space-y-0.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-100 tracking-tight flex items-center gap-2">
              <span>Nutrition Tracker</span>
              <span className="text-teal-400"><Apple className="w-5 h-5" /></span>
            </h1>
          </div>

          <button
            onClick={() => handleOpenAddModal()}
            className="bg-teal-500 text-slate-950 font-bold text-xs sm:text-sm px-4 py-2 rounded-lg hover:bg-teal-400 active:scale-95 transition-all shadow-[0_0_15px_rgba(45,212,191,0.25)] flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Log Meal</span>
          </button>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
          
          {/* Dashboard Stats Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Progress Counters & Meal Logs */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Daily Energy Summary Card */}
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <h3 className="text-base font-bold text-slate-100 tracking-tight uppercase text-slate-400">
                    Daily Energy Summary
                  </h3>
                  {/* Goal Dropdown */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-slate-500 font-semibold">Diet Goal:</span>
                    <select
                      value={selectedGoal}
                      onChange={(e) => setSelectedGoal(e.target.value as GoalType)}
                      className="bg-slate-950 border border-slate-800 text-teal-400 font-bold text-xs px-3.5 py-1.5 rounded-lg focus:outline-none focus:border-teal-505 transition-colors cursor-pointer"
                    >
                      <option value="Balanced Diet">Balanced Diet</option>
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="Fat Loss">Fat Loss</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  {/* Target Calories */}
                  <div className="text-center md:text-left space-y-1 bg-slate-950/40 p-4 rounded-xl border border-slate-800/60">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Daily Goal</span>
                    <span className="text-2xl font-extrabold text-slate-200">{target.calories} <span className="text-xs text-slate-500">kcal</span></span>
                  </div>

                  {/* Consumed Calories Progress Bar */}
                  <div className="space-y-2.5 md:col-span-2">
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Consumed</span>
                        <span className="text-2xl font-extrabold text-teal-400">{totalCalories} <span className="text-xs text-slate-500">kcal</span></span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Remaining</span>
                        <span className="text-2xl font-extrabold text-indigo-400">{caloriesRemaining} <span className="text-xs text-slate-500">kcal</span></span>
                      </div>
                    </div>
                    {/* Progress slider bar */}
                    <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full shadow-[0_0_12px_rgba(45,212,191,0.4)] transition-all duration-500"
                        style={{ width: `${caloriesPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Macronutrient Tracking Bars */}
                <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {/* Protein */}
                  <div className="space-y-1.5 bg-slate-950/30 p-4 rounded-xl border border-slate-800/40">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-emerald-400">Protein</span>
                      <span className="text-slate-300">{totalProtein}g / {target.protein}g</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${Math.min(100, (totalProtein / target.protein) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Carbs */}
                  <div className="space-y-1.5 bg-slate-950/30 p-4 rounded-xl border border-slate-800/40">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-indigo-400">Carbs</span>
                      <span className="text-slate-300">{totalCarbs}g / {target.carbs}g</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500 transition-all duration-500"
                        style={{ width: `${Math.min(100, (totalCarbs / target.carbs) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Fats */}
                  <div className="space-y-1.5 bg-slate-950/30 p-4 rounded-xl border border-slate-800/40">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-pink-400">Fats</span>
                      <span className="text-slate-300">{totalFats}g / {target.fats}g</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-pink-500 transition-all duration-500"
                        style={{ width: `${Math.min(100, (totalFats / target.fats) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Meal Groups Logs */}
              <div className="space-y-6">
                {mealTypesList.map((type) => {
                  const items = meals.filter(m => m.mealType === type);
                  return (
                    <div key={type} className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
                      <div className="px-6 py-4.5 bg-slate-950/50 border-b border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Utensils className="w-4 h-4 text-teal-400" />
                          <h4 className="text-base font-extrabold text-slate-100">{type}</h4>
                        </div>
                        <button
                          onClick={() => handleOpenAddModal(type)}
                          className="flex items-center gap-1 text-xs text-teal-400 hover:text-teal-300 font-bold transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>

                      <div className="p-5 divide-y divide-slate-800/60">
                        {items.length > 0 ? (
                          items.map((meal) => (
                            <div key={meal.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                              <div className="space-y-1">
                                <h5 className="text-sm font-bold text-slate-200">{meal.name}</h5>
                                <div className="flex flex-wrap gap-x-3 gap-y-1 text-2xs font-semibold text-slate-500">
                                  <span>P: <strong className="text-emerald-400">{meal.protein}g</strong></span>
                                  <span>C: <strong className="text-indigo-400">{meal.carbs}g</strong></span>
                                  <span>F: <strong className="text-pink-400">{meal.fats}g</strong></span>
                                </div>
                              </div>

                              <div className="flex items-center gap-4">
                                <span className="text-sm font-extrabold text-teal-400">{meal.calories} kcal</span>
                                <button
                                  onClick={() => handleDeleteMeal(meal.id)}
                                  className="text-slate-600 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                                  title="Delete meal entry"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="py-6 text-center text-xs text-slate-500 font-medium">
                            No food items logged under {type} yet today.
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Right Column: FitAI Meal Ideas */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* FitAI Meal Planner Advice Panel */}
              <div className="p-[1.5px] rounded-2xl bg-gradient-to-r from-teal-500 via-indigo-500 to-cyan-400 shadow-xl">
                <div className="bg-slate-900 rounded-[15px] p-6 space-y-5 animate-in fade-in duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-100">
                      FitAI Food Advisor
                    </h3>
                  </div>

                  <p className="text-slate-300 text-xs leading-relaxed">
                    Here are AI recommended meal blueprints optimized for your goal: <strong className="text-teal-400">{selectedGoal}</strong>. Tap to log them instantly!
                  </p>

                  <div className="space-y-4 pt-1">
                    {suggestedMeals[selectedGoal].map((meal, index) => (
                      <div 
                        key={index} 
                        className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4.5 space-y-3 hover:border-teal-500/35 transition-all"
                      >
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-slate-250">{meal.name}</h4>
                          <p className="text-[10px] text-slate-500 leading-normal">
                            {meal.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-800/50 pt-2.5">
                          <div className="text-[11px] font-bold text-teal-400">
                            {meal.calories} kcal
                          </div>
                          
                          {/* Quick Add Selector */}
                          <div className="flex items-center gap-1.5">
                            {['B', 'L', 'D', 'S'].map((letter, lidx) => {
                              const types: MealItem['mealType'][] = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
                              const targetType = types[lidx];
                              return (
                                <button
                                  key={letter}
                                  onClick={() => handleAddSuggestedMeal(meal, targetType)}
                                  className="w-5.5 h-5.5 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] font-extrabold text-slate-400 hover:text-teal-300 hover:border-teal-500/50 transition-colors cursor-pointer"
                                  title={`Log as ${targetType}`}
                                >
                                  {letter}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>

        </main>
      </div>

      {/* Glassmorphic Add Custom Meal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop with blur */}
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
            onClick={() => setShowAddModal(false)}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-lg flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-950/50">
              <div className="flex items-center gap-2">
                <Utensils className="w-5 h-5 text-teal-400" />
                <h2 className="text-lg font-bold text-slate-100">Log Meal Entry</h2>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="w-9 h-9 rounded-full bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveMeal} className="p-6 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
              {/* Meal Name */}
              <div className="space-y-1">
                <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Food / Meal Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Scrambled Eggs & Whole Wheat Toast"
                  value={mealName}
                  onChange={(e) => setMealName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              {/* Meal Type Selection */}
              <div className="space-y-1">
                <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Meal Time Type</label>
                <select
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snacks">Snacks</option>
                </select>
              </div>

              {/* Calories */}
              <div className="space-y-1">
                <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Calories (kcal)</label>
                <input 
                  type="number"
                  min="0"
                  required
                  placeholder="e.g. 450"
                  value={calories}
                  onChange={(e) => setCalories(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              {/* Macronutrients Grid */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider block">Protein (g)</label>
                  <input 
                    type="number"
                    min="0"
                    placeholder="g"
                    value={protein}
                    onChange={(e) => setProtein(e.target.value)}
                    className="w-full text-center px-2 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-wider block">Carbs (g)</label>
                  <input 
                    type="number"
                    min="0"
                    placeholder="g"
                    value={carbs}
                    onChange={(e) => setCarbs(e.target.value)}
                    className="w-full text-center px-2 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold text-pink-400 uppercase tracking-wider block">Fats (g)</label>
                  <input 
                    type="number"
                    min="0"
                    placeholder="g"
                    value={fats}
                    onChange={(e) => setFats(e.target.value)}
                    className="w-full text-center px-2 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-pink-500"
                  />
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-800 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-teal-500 text-slate-950 text-xs font-extrabold hover:bg-teal-400 active:scale-95 shadow-[0_0_15px_rgba(45,212,191,0.25)] transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Log Food</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fixed Mobile Bottom Navigation Bar with exact spec hooks */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-6 py-3 flex items-center justify-around z-30 lg:hidden shadow-2xl">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Dashboard', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <HomeIcon className="w-5 h-5" />
          <span>Home</span>
        </a>

        <a
          href="#workouts"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Explore Workouts', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <Dumbbell className="w-5 h-5" />
          <span>Workouts</span>
        </a>

        <a
          href="#exercises"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Explore Exercises', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <ListOrdered className="w-5 h-5" />
          <span>Exercises</span>
        </a>

        <a
          href="#progress"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Dashboard', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <TrendingUp className="w-5 h-5" />
          <span>Progress</span>
        </a>
      </nav>
    </div>
  );
};
