import React from 'react';
import { 
  ArrowRight, 
  Play, 
  Dumbbell, 
  Flame, 
  Utensils, 
  Sliders, 
  CircleDot, 
  Sparkles, 
  BarChart3, 
  ChevronRight 
} from 'lucide-react';
import { ScreenName, TransitionType } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: ScreenName, transition: TransitionType) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div id="home-screen" className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans selection:bg-teal-400 selection:text-slate-950">
      {/* Top Navigation */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-slate-800/60">
        <div 
          onClick={() => onNavigate('FitForAll | Home', 'none')} 
          className="text-2xl font-bold tracking-tight text-teal-400 cursor-pointer select-none"
        >
          FitForAll
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center space-x-8 text-[15px] font-medium text-slate-400">
          <a
            href="#workouts"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('FitForAll | Explore Workouts', 'push');
            }}
            className="hover:text-teal-400 transition-colors cursor-pointer"
          >
            Workouts
          </a>
          <a
            href="#exercises"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('FitForAll | Explore Workouts', 'push');
            }}
            className="hover:text-teal-400 transition-colors cursor-pointer"
          >
            Exercises
          </a>
          <a
            href="#nutrition"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('FitForAll | Nutrition', 'push');
            }}
            className="hover:text-teal-400 transition-colors cursor-pointer"
          >
            Nutrition
          </a>
          <a
            href="#progress"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('FitForAll | Dashboard', 'push');
            }}
            className="hover:text-teal-400 transition-colors cursor-pointer"
          >
            Progress
          </a>
          <a
            href="#learn"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="hover:text-teal-400 transition-colors cursor-pointer"
          >
            Learn
          </a>
          <a
            href="#community"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="hover:text-teal-400 transition-colors cursor-pointer"
          >
            Community
          </a>
        </nav>

        {/* Right CTA buttons */}
        <div className="flex items-center space-x-4">
          <button
            id="btn-login-home"
            onClick={() => onNavigate('FitForAll | Dashboard', 'push')}
            className="bg-slate-800 py-2 px-4 rounded-lg text-xs font-semibold border border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white cursor-pointer transition-colors"
          >
            Log In
          </button>
          <button
            id="btn-get-started-home"
            onClick={() => onNavigate('FitForAll | Personalization Quiz', 'slide_up')}
            className="bg-teal-500 text-slate-950 font-bold text-sm px-6 py-2.5 rounded-lg hover:bg-teal-400 active:scale-95 transition-all shadow-[0_0_15px_rgba(45,212,191,0.25)] cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-100 leading-[1.05]">
                Fitness that fits <br />
                <span className="text-teal-400">your life.</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-xl leading-relaxed pt-2">
                Experience hyper-personalized workouts and adaptive guidance designed around your unique schedule, goals, and recovery capacity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="btn-start-free-trial-home"
                onClick={() => onNavigate('FitForAll | Personalization Quiz', 'push')}
                className="bg-indigo-600 text-white font-semibold text-base px-7 py-3.5 rounded-lg hover:bg-indigo-500 active:scale-95 transition-all flex items-center gap-3 shadow-lg shadow-indigo-900/30 cursor-pointer"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('FitForAll | Explore Workouts', 'push')}
                className="bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-base px-6 py-3.5 rounded-lg hover:bg-slate-700 active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer shadow-sm"
              >
                <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-slate-200 ml-0.5" />
                </div>
                <span>Watch Demo</span>
              </button>
            </div>
          </div>

          {/* Right Column - Floating Preview Card */}
          <div className="lg:col-span-6 flex justify-center relative">
            {/* Background Ambient Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/10 via-indigo-500/10 to-teal-500/10 rounded-3xl blur-2xl -z-10" />

            <div className="w-full max-w-md bg-slate-900 rounded-2xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-slate-800 space-y-6">
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                    TODAY'S FOCUS
                  </span>
                  <h3 className="text-xl font-bold text-slate-100 mt-0.5">
                    Upper Body Power
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                  <Dumbbell className="w-5 h-5" />
                </div>
              </div>

              {/* 3 Stats Grid */}
              <div className="grid grid-cols-3 gap-3">
                {/* Activity Gauge */}
                <div className="bg-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center text-center border border-slate-700/80">
                  <div className="relative w-14 h-14 flex items-center justify-center">
                    <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-700"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-teal-400"
                        strokeDasharray="80, 100"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <span className="absolute text-xs font-bold text-slate-100">80%</span>
                  </div>
                  <span className="text-[12px] font-medium text-slate-400 mt-1">Activity</span>
                </div>

                {/* Calories */}
                <div className="bg-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center text-center border border-slate-700/80">
                  <span className="text-xl font-extrabold text-slate-100">1,240</span>
                  <span className="text-[11px] font-medium text-slate-400 mt-1">Kcal Burned</span>
                </div>

                {/* Streak */}
                <div className="bg-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center text-center border border-slate-700/80">
                  <div className="flex items-center gap-1 text-xl font-extrabold text-slate-100">
                    <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span>12</span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-400 mt-1">Day Streak</span>
                </div>
              </div>

              {/* Up Next Card */}
              <div className="pt-1">
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase block mb-2.5">
                  UP NEXT
                </span>
                <div 
                  onClick={() => onNavigate('FitForAll | Dashboard', 'push')}
                  className="bg-slate-800/60 rounded-xl p-4 border border-slate-700 hover:border-teal-500/40 hover:bg-slate-800 transition-all flex items-center justify-between cursor-pointer group shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-teal-400">
                      <Utensils className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100 group-hover:text-teal-400 transition-colors">
                        Post-Workout Meal
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        High Protein • 450 kcal
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Logos / Social Proof */}
        <div className="mt-28 text-center">
          <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-8">
            TRUSTED BY 50,000+ FITNESS ENTHUSIASTS
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-slate-500 font-bold text-xl sm:text-2xl">
            <span className="hover:text-teal-400 transition-colors">WellnessCo</span>
            <span className="hover:text-teal-400 transition-colors">ActiveLife</span>
            <span className="hover:text-teal-400 transition-colors">FitTech</span>
            <span className="hover:text-teal-400 transition-colors">HealthTrack</span>
          </div>
        </div>

        {/* Feature Section */}
        <div className="mt-32">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Intelligent fitness at your fingertips
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Everything you need to reach your goals, adapting to your progress every step of the way.
            </p>
          </div>

          {/* 4 Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Adaptive Workouts */}
            <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 shadow-lg hover:border-slate-700 transition-all space-y-5">
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                <Sliders className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-100">Adaptive Workouts</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Programs that adjust daily based on your readiness, sleep, and past performance. Never hit a plateau again.
                </p>
              </div>
            </div>

            {/* Card 2: Macro Tracking */}
            <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 shadow-lg hover:border-slate-700 transition-all space-y-5">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <CircleDot className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-100">Macro Tracking</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Seamlessly track nutrition with tailored goals.
                </p>
              </div>
            </div>

            {/* Card 3: AI Coaching Insights */}
            <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 shadow-lg hover:border-slate-700 transition-all relative overflow-hidden space-y-5">
              {/* Subtle top-right indigo soft aura */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-600/15 rounded-bl-full pointer-events-none -z-0" />
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-300 relative z-10">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="space-y-2 relative z-10">
                <h3 className="text-xl font-bold text-slate-100">AI Coaching Insights</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Real-time feedback and form correction suggestions based on your logged data.
                </p>
              </div>
            </div>

            {/* Card 4: Advanced Analytics */}
            <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 shadow-lg hover:border-slate-700 transition-all flex flex-col justify-between space-y-5">
              <div className="space-y-5">
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-teal-400">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-100">Advanced Analytics</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Visualize your journey with beautiful, intuitive charts. See exactly how far you've come.
                  </p>
                </div>
              </div>

              {/* Mini stylized bar chart graphic at bottom right */}
              <div className="flex items-end justify-end gap-2 pt-4">
                <div className="w-8 h-4 bg-slate-700 rounded-xs" />
                <div className="w-8 h-8 bg-slate-700 rounded-xs" />
                <div className="w-8 h-5 bg-slate-700 rounded-xs" />
                <div className="w-8 h-14 bg-indigo-500 rounded-xs" />
                <div className="w-8 h-18 bg-teal-400 rounded-xs shadow-[0_0_10px_rgba(45,212,191,0.4)]" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-slate-950 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-slate-400">
          <div className="flex items-center gap-6">
            <span className="font-bold text-lg text-teal-400">FitForAll</span>
            <span>© 2024 FitForAll. Adaptive Vitality.</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#privacy" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-teal-400 transition-colors">Terms of Service</a>
            <a href="#help" className="hover:text-teal-400 transition-colors">Help Center</a>
            <a href="#careers" className="hover:text-teal-400 transition-colors">Careers</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
