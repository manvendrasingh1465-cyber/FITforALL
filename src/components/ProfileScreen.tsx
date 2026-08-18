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
  Award,
  Clock,
  Check,
  User,
  ChevronRight
} from 'lucide-react';
import { ScreenName, TransitionType, UserProfile, WorkoutSession } from '../types';

interface ProfileScreenProps {
  onNavigate: (screen: ScreenName, transition: TransitionType) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate }) => {
  // Load Profile from LocalStorage
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('fitforall_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      name: 'MANVENDRA',
      age: '24',
      weight: '172',
      targetWeight: '165',
      fitnessLevel: 'Intermediate',
      primaryGoal: 'Fat Loss'
    };
  });

  // Load Workouts History from LocalStorage
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutSession[]>(() => {
    const saved = localStorage.getItem('fitforall_workout_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    // Default initial mock history
    return [
      { id: 'h1', workoutName: 'Foundation Kettlebell Flow', duration: 20, caloriesBurned: 250, date: '2026-08-16' },
      { id: 'h2', workoutName: 'Sports conditioning Speed Drill', duration: 30, caloriesBurned: 400, date: '2026-08-17' },
      { id: 'h3', workoutName: 'High-Intensity Pilates Core', duration: 25, caloriesBurned: 220, date: '2026-08-18' }
    ];
  });

  // Modal Logger State
  const [showLogModal, setShowLogModal] = useState(false);
  const [logName, setLogName] = useState('');
  const [logDuration, setLogDuration] = useState('');
  const [logCalories, setLogCalories] = useState('');
  const [logDate, setLogDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('fitforall_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('fitforall_workout_history', JSON.stringify(workoutHistory));
  }, [workoutHistory]);

  // Handle Profile Form Changes
  const handleProfileChange = (field: keyof UserProfile, value: string) => {
    setProfile({
      ...profile,
      [field]: value
    });
  };

  // Log completed workout session
  const handleLogWorkoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logName.trim()) return;

    const newSession: WorkoutSession = {
      id: 'session-' + Date.now(),
      workoutName: logName.trim(),
      duration: logDuration ? parseInt(logDuration, 10) : 0,
      caloriesBurned: logCalories ? parseInt(logCalories, 10) : 0,
      date: logDate || new Date().toISOString().split('T')[0]
    };

    setWorkoutHistory([newSession, ...workoutHistory]);

    // Reset logger states
    setLogName('');
    setLogDuration('');
    setLogCalories('');
    setLogDate(new Date().toISOString().split('T')[0]);
    setShowLogModal(false);
  };

  // Delete logged workout item
  const handleDeleteWorkout = (id: string) => {
    setWorkoutHistory(workoutHistory.filter(w => w.id !== id));
  };

  // Aggregate Stats Calculations
  const totalSessions = workoutHistory.length;
  const totalTime = workoutHistory.reduce((sum, item) => sum + item.duration, 0);
  const totalCalories = workoutHistory.reduce((sum, item) => sum + item.caloriesBurned, 0);

  // Dynamic active streak calculation (days active in a row based on log dates)
  const calculateStreak = () => {
    if (workoutHistory.length === 0) return 0;
    const datesSet = new Set(workoutHistory.map(w => w.date));
    let streak = 0;
    let checkDate = new Date();
    
    // Check backwards from today
    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      if (datesSet.has(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        // If today is not logged, check if yesterday was logged to preserve streak
        if (streak === 0) {
          checkDate.setDate(checkDate.getDate() - 1);
          const yesterdayStr = checkDate.toISOString().split('T')[0];
          if (datesSet.has(yesterdayStr)) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
            continue;
          }
        }
        break;
      }
    }
    return streak;
  };

  const streakDays = calculateStreak();

  return (
    <div id="profile-screen" className="min-h-screen bg-[#020617] text-slate-100 flex font-sans select-none pb-24 lg:pb-12 animate-in fade-in duration-300">
      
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

            {/* Nutrition */}
            <a
              href="#nutrition"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Nutrition', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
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

        {/* Bottom Profile Info (Active highlight to show selected tab state) */}
        <div className="pt-4 border-t border-slate-800 flex items-center gap-3 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800 shadow-md">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"
            alt={`${profile.name} Avatar`}
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover border border-teal-500/50 shadow-[0_0_8px_rgba(45,212,191,0.2)]"
          />
          <div>
            <h4 className="text-sm font-bold text-slate-100 leading-tight block truncate max-w-[120px]">{profile.name}</h4>
            <p className="text-xs text-teal-400 font-semibold">Pro Member</p>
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
              <span>Profile Settings & Stats</span>
              <span className="text-teal-400"><Award className="w-5 h-5" /></span>
            </h1>
          </div>

          <button
            onClick={() => setShowLogModal(true)}
            className="bg-teal-500 text-slate-950 font-bold text-xs sm:text-sm px-4 py-2 rounded-lg hover:bg-teal-400 active:scale-95 transition-all shadow-[0_0_15px_rgba(45,212,191,0.25)] flex items-center gap-1.5 cursor-pointer font-sans"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Log Workout</span>
          </button>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
          
          {/* Top Workout Stats Grid */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            
            {/* Completed Workouts */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-md flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="space-y-0.5">
                <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider block">Sessions</span>
                <span className="text-xl sm:text-2xl font-black text-slate-100">{totalSessions}</span>
              </div>
            </div>

            {/* Total Duration */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-md flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                <Clock className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="space-y-0.5">
                <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider block">Duration</span>
                <span className="text-xl sm:text-2xl font-black text-slate-100">{totalTime} <span className="text-xs font-semibold text-slate-500">min</span></span>
              </div>
            </div>

            {/* Calories Burned */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-md flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-450 shrink-0">
                <Flame className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="space-y-0.5">
                <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider block">Calories</span>
                <span className="text-xl sm:text-2xl font-black text-slate-100">{totalCalories} <span className="text-xs font-semibold text-slate-500">kcal</span></span>
              </div>
            </div>

            {/* Active Streak */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-md flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <Award className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="space-y-0.5">
                <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider block">Streak</span>
                <span className="text-xl sm:text-2xl font-black text-slate-100">{streakDays} <span className="text-xs font-semibold text-slate-500">days</span></span>
              </div>
            </div>

          </section>

          {/* Two-Column split: Edit Profile settings (Left) vs Log History (Right) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Edit Profile Details Form */}
            <div className="lg:col-span-5 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden p-6 space-y-6">
              
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-400">
                  <User className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-base font-bold text-slate-100">
                  Edit Profile Details
                </h3>
              </div>

              {/* Form Input fields */}
              <div className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Full Name</label>
                  <input 
                    type="text"
                    required
                    value={profile.name}
                    onChange={(e) => handleProfileChange('name', e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>

                {/* Age & Current Weight Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Age</label>
                    <input 
                      type="number"
                      required
                      value={profile.age}
                      onChange={(e) => handleProfileChange('age', e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Weight (lbs)</label>
                    <input 
                      type="number"
                      required
                      value={profile.weight}
                      onChange={(e) => handleProfileChange('weight', e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Target Weight */}
                <div className="space-y-1.5">
                  <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Target Weight (lbs)</label>
                  <input 
                    type="number"
                    required
                    value={profile.targetWeight}
                    onChange={(e) => handleProfileChange('targetWeight', e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>

                {/* Fitness Level Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Fitness Level</label>
                  <select
                    value={profile.fitnessLevel}
                    onChange={(e) => handleProfileChange('fitnessLevel', e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                {/* Fitness Goal Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Primary Goal</label>
                  <select
                    value={profile.primaryGoal}
                    onChange={(e) => handleProfileChange('primaryGoal', e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                  >
                    <option value="Muscle Gain">Muscle Gain</option>
                    <option value="Fat Loss">Fat Loss</option>
                    <option value="General Fitness">General Fitness</option>
                    <option value="Athletic Performance">Athletic Performance</option>
                  </select>
                </div>

                <div className="pt-2 text-2xs text-slate-500 font-medium italic leading-normal">
                  Changes save instantly to local storage and refresh sidebar references automatically.
                </div>
              </div>

            </div>

            {/* Right Column: Workout History Log List */}
            <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden p-6 space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-400">
                    <Dumbbell className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-100">
                    Workout History Log
                  </h3>
                </div>
                <span className="text-2xs bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-md text-slate-400 font-bold">
                  {workoutHistory.length} Sessions
                </span>
              </div>

              {/* Workout History List container */}
              <div className="divide-y divide-slate-800/60 max-h-[480px] overflow-y-auto pr-1.5 custom-scrollbar">
                {workoutHistory.length > 0 ? (
                  workoutHistory.map((item) => (
                    <div key={item.id} className="py-4.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                      
                      <div className="space-y-1.5 min-w-0">
                        <h4 className="text-sm font-extrabold text-slate-200 truncate pr-4">
                          {item.workoutName}
                        </h4>
                        
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-slate-500 font-semibold">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-600" />
                            <span>{item.duration} min</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 text-rose-500/50" />
                            <span>{item.caloriesBurned} kcal</span>
                          </span>
                          <span className="text-slate-600">|</span>
                          <span className="text-slate-500">{item.date}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteWorkout(item.id)}
                        className="text-slate-600 hover:text-rose-450 p-1.5 hover:bg-slate-950/40 rounded-lg transition-all shrink-0 cursor-pointer"
                        title="Delete Session"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                    </div>
                  ))
                ) : (
                  <div className="py-16 text-center text-xs text-slate-500 font-medium space-y-2">
                    <p>No workout sessions logged yet.</p>
                    <button
                      onClick={() => setShowLogModal(true)}
                      className="text-teal-400 hover:underline font-bold transition-all cursor-pointer"
                    >
                      Log your first session now
                    </button>
                  </div>
                )}
              </div>

            </div>

          </section>

        </main>
      </div>

      {/* Glassmorphic Log Completed Workout Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop with blur */}
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
            onClick={() => setShowLogModal(false)}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-lg flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-950/50">
              <div className="flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-teal-400" />
                <h2 className="text-lg font-bold text-slate-100">Log Completed Session</h2>
              </div>
              <button 
                onClick={() => setShowLogModal(false)}
                className="w-9 h-9 rounded-full bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleLogWorkoutSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
              {/* Workout Name */}
              <div className="space-y-1">
                <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Workout / Routine Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Strength Powerlifting Base"
                  value={logName}
                  onChange={(e) => setLogName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              {/* Duration */}
              <div className="space-y-1">
                <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Duration (minutes)</label>
                <input 
                  type="number"
                  min="1"
                  required
                  placeholder="e.g. 45"
                  value={logDuration}
                  onChange={(e) => setLogDuration(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              {/* Calories Burned */}
              <div className="space-y-1">
                <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Calories Burned (kcal)</label>
                <input 
                  type="number"
                  min="0"
                  required
                  placeholder="e.g. 350"
                  value={logCalories}
                  onChange={(e) => setLogCalories(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              {/* Workout Date */}
              <div className="space-y-1">
                <label className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider block">Date Completed</label>
                <input 
                  type="date"
                  required
                  value={logDate}
                  onChange={(e) => setLogDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-800 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-teal-500 text-slate-950 text-xs font-extrabold hover:bg-teal-400 active:scale-95 shadow-[0_0_15px_rgba(45,212,191,0.25)] transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Log Workout</span>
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
