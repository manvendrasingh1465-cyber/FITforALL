import React, { useState, useEffect } from 'react';
import {
  Home as HomeIcon,
  Dumbbell,
  ListOrdered,
  Apple,
  TrendingUp,
  BookOpen,
  Users,
  Bell,
  Footprints,
  Droplet,
  Moon,
  Flame,
  Play,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { ScreenName, TransitionType } from '../types';

interface DashboardScreenProps {
  onNavigate: (screen: ScreenName, transition: TransitionType) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ onNavigate }) => {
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

  const [activeTab, setActiveTab] = useState('overview');
  const [workoutStarted, setWorkoutStarted] = useState(false);

  return (
    <div id="dashboard-screen" className="min-h-screen bg-[#020617] text-slate-100 flex font-sans select-none">
      {/* Left Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-800 bg-slate-900 p-6 justify-between shrink-0 fixed top-0 bottom-0 left-0 z-20">
        <div className="space-y-8">
          {/* Logo matching exact xpath //h1[text()='FitForAll'] */}
          <h1
            onClick={() => onNavigate('FitForAll | Home', 'push_back')}
            className="text-2xl font-bold tracking-tight text-teal-400 cursor-pointer"
          >
            FitForAll
          </h1>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {/* Home (Active) */}
            <a
              href="#home"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-teal-500 text-slate-950 font-bold text-sm transition-all shadow-[0_0_15px_rgba(45,212,191,0.2)] cursor-pointer"
            >
              <HomeIcon className="w-5 h-5" />
              <span>Home</span>
            </a>

            {/* Workouts (navigates to Explore Workouts per spec) */}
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
                onNavigate('FitForAll | Explore Workouts', 'none');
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
              onClick={(e) => e.preventDefault()}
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
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0 pb-24 lg:pb-12">
        {/* Top Header Bar for Mobile & Greetings */}
        <header className="w-full px-6 lg:px-10 pt-8 pb-4 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-100 tracking-tight flex items-center gap-2">
              <span>Good morning, {profileName}</span>
              <span className="inline-block animate-bounce">👋</span>
            </h1>
            <p className="text-slate-400 text-sm sm:text-base font-normal">
              Ready to crush your goals today?
            </p>
          </div>

          <button
            title="Notifications"
            className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white shadow-lg hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <Bell className="w-5 h-5" />
          </button>
        </header>

        {/* Main Content Grid */}
        <main className="flex-1 px-6 lg:px-10 py-6 max-w-7xl w-full mx-auto space-y-8">
          {/* 4 Quick Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {/* Steps Card */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-3">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                <Footprints className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase block">
                  STEPS
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xl sm:text-2xl font-extrabold text-slate-100">6,240</span>
                  <span className="text-xs text-slate-500 font-medium">/ 10,000</span>
                </div>
              </div>
              {/* Progress bar */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-teal-400 rounded-full w-[62%] shadow-[0_0_8px_rgba(45,212,191,0.5)]" />
              </div>
            </div>

            {/* Water Card */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-3">
              <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <Droplet className="w-4 h-4 fill-sky-400" />
              </div>
              <div>
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase block">
                  WATER
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xl sm:text-2xl font-extrabold text-slate-100">1.2L</span>
                  <span className="text-xs text-slate-500 font-medium">/ 2.5L</span>
                </div>
              </div>
              {/* Progress bar */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-sky-400 rounded-full w-[48%]" />
              </div>
            </div>

            {/* Sleep Card */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Moon className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase block">
                  SLEEP
                </span>
                <div className="mt-0.5">
                  <span className="text-xl sm:text-2xl font-extrabold text-slate-100">7h 15m</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-medium pt-0.5">Good quality</p>
            </div>

            {/* Streak Card */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Flame className="w-4 h-4 fill-amber-400" />
              </div>
              <div>
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase block">
                  STREAK
                </span>
                <div className="mt-0.5">
                  <span className="text-xl sm:text-2xl font-extrabold text-slate-100">12 Days</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-medium pt-0.5">Keep it up!</p>
            </div>
          </div>

          {/* Main Dashboard Split Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Big Focus Card (Hero Workout) */}
            <div className="lg:col-span-8 relative rounded-2xl overflow-hidden min-h-[380px] sm:min-h-[420px] flex flex-col justify-between p-7 sm:p-9 shadow-2xl bg-slate-950 border border-slate-800 group">
              {/* Background Athlete Image */}
              <img
                src="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=1200&q=80"
                alt="Today's Workout"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-40 group-hover:scale-105 transition-transform duration-700"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

              {/* Top Badge */}
              <div className="relative z-10">
                <span className="inline-block bg-teal-500/20 border border-teal-500/30 backdrop-blur-md text-teal-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider">
                  TODAY'S FOCUS
                </span>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 space-y-6">
                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-100 tracking-tight">
                    Upper Body Power
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300 font-medium">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>45 Min</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1.5">
                      <Dumbbell className="w-4 h-4 text-slate-400" />
                      <span>Intermediate</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-amber-400" />
                      <span>350 kcal</span>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    onClick={() => setWorkoutStarted(!workoutStarted)}
                    className="bg-teal-500 text-slate-950 font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl hover:bg-teal-400 active:scale-95 transition-all flex items-center gap-2.5 shadow-[0_0_20px_rgba(45,212,191,0.3)] cursor-pointer"
                  >
                    {workoutStarted ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 fill-slate-950 text-teal-400" />
                        <span>Workout in Progress...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-slate-950" />
                        <span>Start Workout</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column (FitAI Insight & Weight Progress) */}
            <div className="lg:col-span-4 space-y-6">
              {/* FitAI Insight Card with glowing gradient border */}
              <div className="p-[1.5px] rounded-2xl bg-gradient-to-r from-teal-500 via-indigo-500 to-cyan-400 shadow-xl">
                <div className="bg-slate-900 rounded-[15px] p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-100">
                      FitAI Insight
                    </h3>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    Based on your last 3 workouts, your recovery score is slightly low. Consider adding a 10-minute stretching routine before today's upper body session to prevent stiffness.
                  </p>

                  <div className="pt-1">
                    <button
                      onClick={() => onNavigate('FitForAll | Explore Workouts', 'push')}
                      className="text-teal-400 hover:text-teal-300 text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:underline cursor-pointer"
                    >
                      <span>View stretches</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Weight Progress Chart Card */}
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-100">
                    Weight Progress
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-slate-400 border border-slate-700 px-2.5 py-1 rounded-full">
                    30 DAYS
                  </span>
                </div>

                {/* SVG Line Chart with Grid */}
                <div className="w-full pt-2">
                  <svg className="w-full h-36 overflow-visible" viewBox="0 0 300 120">
                    {/* Horizontal Grid lines */}
                    <line x1="0" y1="15" x2="300" y2="15" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="0" y1="45" x2="300" y2="45" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="0" y1="75" x2="300" y2="75" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="0" y1="105" x2="300" y2="105" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

                    {/* Vertical Grid lines */}
                    <line x1="40" y1="0" x2="40" y2="115" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="120" y1="0" x2="120" y2="115" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="200" y1="0" x2="200" y2="115" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="260" y1="0" x2="260" y2="115" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

                    {/* Gradient for area fill */}
                    <defs>
                      <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Smooth curve line */}
                    <path
                      d="M 5 95 Q 70 90 145 92 T 230 45 Q 260 20 295 35"
                      fill="none"
                      stroke="#2dd4bf"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />

                    {/* Data Points */}
                    <circle cx="145" cy="92" r="5" fill="#020617" stroke="#2dd4bf" strokeWidth="2.5" />
                    <circle cx="230" cy="45" r="5" fill="#020617" stroke="#2dd4bf" strokeWidth="2.5" />
                    <circle cx="275" cy="30" r="5" fill="#020617" stroke="#2dd4bf" strokeWidth="2.5" />
                  </svg>

                  {/* X Axis Labels */}
                  <div className="flex justify-between text-[11px] text-slate-500 font-semibold px-2 pt-1">
                    <span>May 1</span>
                    <span>May 15</span>
                    <span>May 30</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Fixed Mobile Bottom Navigation Bar with exact spec hooks */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-6 py-3 flex items-center justify-around z-30 lg:hidden shadow-2xl">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
          }}
          className="flex flex-col items-center gap-1 text-xs font-bold text-teal-400 cursor-pointer"
        >
          <HomeIcon className="w-5 h-5 text-teal-400" />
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
          href="#progress"
          onClick={(e) => {
            e.preventDefault();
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
