import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ScreenName, TransitionType } from '../types';

interface QuizScreenProps {
  onNavigate: (screen: ScreenName, transition: TransitionType) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ onNavigate }) => {
  const [age, setAge] = useState('28');
  const [weight, setWeight] = useState('165');
  const [height, setHeight] = useState('175');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGeneratePlan = () => {
    setIsGenerating(true);
    setTimeout(() => {
      onNavigate('FitForAll | Dashboard', 'push');
    }, 400);
  };

  return (
    <div id="quiz-screen" className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans relative select-none">
      {/* Top Progress Line */}
      <div className="w-full bg-slate-800 h-1.5 relative">
        <div className="w-3/4 h-full bg-teal-400 rounded-full shadow-[0_0_8px_rgba(45,212,191,0.5)] transition-all duration-300" />
      </div>

      {/* Header */}
      <header className="w-full py-6 flex items-center justify-center border-b border-slate-800">
        <div 
          onClick={() => onNavigate('FitForAll | Home', 'push_back')}
          className="text-xl font-bold tracking-tight text-teal-400 cursor-pointer"
        >
          FitForAll
        </div>
      </header>

      {/* Centered Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 max-w-xl mx-auto w-full">
        <div className="w-full bg-slate-900 rounded-2xl border border-slate-800 p-8 sm:p-10 shadow-2xl space-y-10">
          {/* Titles */}
          <div className="text-center space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
              Let's set your baseline.
            </h1>
            <p className="text-slate-400 text-sm sm:text-base">
              This helps us calculate your starting metrics accurately.
            </p>
          </div>

          {/* Form Fields */}
          <div className="space-y-6 pt-2">
            {/* Age Field */}
            <div className="space-y-2">
              <label htmlFor="input-age" className="text-xs font-bold tracking-wider text-slate-400 uppercase block">
                AGE
              </label>
              <div className="border-b border-slate-700 focus-within:border-teal-400 transition-colors pb-1">
                <input
                  id="input-age"
                  type="text"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 28"
                  className="w-full py-2 text-slate-100 placeholder-slate-500 focus:outline-none text-base bg-transparent font-medium"
                />
              </div>
            </div>

            {/* Weight Field */}
            <div className="space-y-2">
              <label htmlFor="input-weight" className="text-xs font-bold tracking-wider text-slate-400 uppercase block">
                WEIGHT (LBS)
              </label>
              <div className="border-b border-slate-700 focus-within:border-teal-400 transition-colors pb-1">
                <input
                  id="input-weight"
                  type="text"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 165"
                  className="w-full py-2 text-slate-100 placeholder-slate-500 focus:outline-none text-base bg-transparent font-medium"
                />
              </div>
            </div>

            {/* Height Field */}
            <div className="space-y-2">
              <label htmlFor="input-height" className="text-xs font-bold tracking-wider text-slate-400 uppercase block">
                HEIGHT (CM)
              </label>
              <div className="border-b border-slate-700 focus-within:border-teal-400 transition-colors pb-1">
                <input
                  id="input-height"
                  type="text"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g. 175"
                  className="w-full py-2 text-slate-100 placeholder-slate-500 focus:outline-none text-base bg-transparent font-medium"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Sticky Bar with Action Button */}
      <footer className="w-full p-6 sm:p-10 flex items-center justify-end">
        <button
          id="btn-next"
          onClick={handleGeneratePlan}
          disabled={isGenerating}
          className="bg-teal-500 text-slate-950 font-bold text-sm tracking-wide px-8 py-3.5 rounded-lg hover:bg-teal-400 active:scale-95 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(45,212,191,0.25)] cursor-pointer disabled:opacity-75"
        >
          {isGenerating ? (
            <>
              <Sparkles className="w-4 h-4 animate-spin text-slate-950" />
              <span>Generating Plan...</span>
            </>
          ) : (
            <>
              <span>Generate Plan</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </footer>
    </div>
  );
};
