import React, { useState, useEffect } from 'react';
import { 
  Apple, 
  Dumbbell, 
  ListOrdered, 
  TrendingUp, 
  BookOpen, 
  Users, 
  Home as HomeIcon,
  Search,
  X,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { ScreenName, TransitionType } from '../types';

interface LearnScreenProps {
  onNavigate: (screen: ScreenName, transition: TransitionType) => void;
}

interface Article {
  id: string;
  title: string;
  category: 'Exercise' | 'Diet' | 'Recovery';
  readTime: string;
  tagline: string;
  image: string;
  summary: string;
  content: string[];
  takeaways: string[];
}

const articles: Article[] = [
  {
    id: 'a1',
    title: 'Cardio vs. Weight Training: The Fat Loss Verdict',
    category: 'Exercise',
    readTime: '6 min read',
    tagline: 'Which exercise modality reigns supreme when your primary goal is body recomposition?',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    summary: 'While cardio burns more calories per minute, strength training builds muscle mass which raises baseline metabolic rate. Let\'s explore the ideal balance for sustained fat loss.',
    content: [
      'For decades, standard fitness advice for fat loss was simple: spend hours on the treadmill. However, modern exercise science has revealed a far more nuanced picture. When comparing cardio directly to weight training, we find that cardio typically burns more calories *during* the active session, but strength training causes a higher calorie burn *post-workout* through a phenomenon known as EPOC (Excess Post-Exercise Oxygen Consumption).',
      'More importantly, calorie deficits without resistance training often result in a loss of both fat and muscle mass. Pushing your body to lift weights sends a strong signal to keep its muscle structure, ensuring that the weight you lose comes strictly from fat tissues.',
      'A pound of muscle burns about three times as many calories at rest as a pound of fat. Therefore, by building muscle through progressive overload, you effectively raise your basal metabolic rate (BMR), turning your body into a more efficient fat-burning engine around the clock.',
      'The Verdict: For optimal body composition, combine both. Dedicate 70% of your exercise sessions to progressive resistance training (lifting weights) and 30% to high-intensity intervals (HIIT) or steady-state aerobic conditioning.'
    ],
    takeaways: [
      'Cardio is excellent for short-term energy output and cardiovascular endurance.',
      'Resistance training preserves lean muscle mass during calorie deficits, preventing metabolic slowing.',
      'EPOC causes your body to burn additional calories for up to 24 hours after a heavy lifting session.',
      'Focus on lifting weights 3-4 times a week, and supplement with cardio for general health.'
    ]
  },
  {
    id: 'a2',
    title: 'Unpacking Macros: Protein, Carbs, and Fats',
    category: 'Diet',
    readTime: '8 min read',
    tagline: 'Go beyond calorie counting. Understand what your body actually uses macronutrients for.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80',
    summary: 'Calorie deficits control weight loss, but macronutrient targets determine whether that weight comes from fat or muscle. Learn how to configure your macro splits.',
    content: [
      'Calories represent the total energy value of your food, but macronutrients (protein, carbohydrates, and fats) represent the structural building blocks. To look, feel, and perform at your best, you need to configure these categories based on your specific physical demands.',
      'PROTEIN (4 kcal per gram): The most crucial macro for active individuals. Protein supplies amino acids needed to rebuild muscle tissue damaged during workouts. It also has the highest thermic effect of food (TEF), meaning your body burns up to 30% of its protein calories just digesting it.',
      'CARBOHYDRATES (4 kcal per gram): The primary and preferred source of energy for high-intensity movement and brain function. When you consume carbs, they are stored in muscles and the liver as glycogen. Skimping on carbs can lead to sluggishness, poor workout intensity, and recovery issues.',
      'FATS (9 kcal per gram): Essential for hormone regulation, brain function, and vitamin absorption. Healthy fats (monounsaturated and polyunsaturated) help maintain testosterone and estrogen levels, keep skin healthy, and provide sustained energy during low-intensity tasks.'
    ],
    takeaways: [
      'Aim for 0.8g to 1.0g of protein per pound of body weight to support muscle growth and fullness.',
      'Adjust carbohydrates based on your daily activity level (more on heavy lifting days).',
      'Ensure fats make up at least 20-25% of your daily calorie intake for optimal endocrine health.',
      'Caloric balance determines your weight, but macro distribution dictates your physique.'
    ]
  },
  {
    id: 'a3',
    title: 'Progressive Overload: The Secret to Muscle Growth',
    category: 'Exercise',
    readTime: '5 min read',
    tagline: 'Why doing the same workout routine every week is holding back your gains.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    summary: 'Your body adapts quickly to resistance. If you do not force it to adapt by slowly increasing training volume, your muscle growth will stall.',
    content: [
      'Your muscles do not want to grow unless they absolutely have to. Muscle is metabolically active tissue, and your body prefers to keep it at a minimum to conserve energy. To force muscle growth (hypertrophy), you must give your body a reason to adapt by applying progressive overload.',
      'Progressive overload is the gradual increase of stress placed upon the musculoskeletal system during training. If you lift the same weights for the same reps every single week, your body will have adapted fully and will not grow any further.',
      'How to overload: You don\'t just have to add weight to the bar. You can overload by doing more reps with the same weight, adding sets to increase training volume, improving execution form (slowing the eccentric phase), or decreasing rest intervals between sets.',
      'Track your progress: Keep a detailed workout log. Every single gym session should aim to beat your previous session by even a single rep or a single pound. This constant positive pressure is what triggers long-term growth.'
    ],
    takeaways: [
      'Overload can be achieved by adding weight, reps, sets, or increasing range of motion.',
      'Maintain strict form. Increasing weight by using momentum is not true progressive overload.',
      'Avoid changing exercises too often; stick to core lifts and progress them over 6-8 weeks.',
      'Keep a training journal to track sets, weight, and reps for every movement.'
    ]
  },
  {
    id: 'a4',
    title: 'Sleep & Recovery: The Unsung Heroes of Hypertrophy',
    category: 'Recovery',
    readTime: '7 min read',
    tagline: 'You don\'t grow in the gym; you grow during rest. Maximize your endocrine recovery.',
    image: 'https://images.unsplash.com/photo-1511295742364-92767fa62d9f?auto=format&fit=crop&w=600&q=80',
    summary: 'Workouts tear muscle tissue down, but sleep and recovery build it back stronger. Learn how sleep deprivation suppresses muscle synthesis.',
    content: [
      'When you are lifting weights, you are actually causing micro-tears in your muscle fibers and triggering inflammatory responses. This is a catabolic state (breaking down tissue). The anabolic state (rebuilding tissue stronger) only occurs when you rest, refuel, and sleep.',
      'During deep sleep (non-REM stage 3), your body releases the majority of its daily dose of Human Growth Hormone (HGH) and testosterone. These hormones are critical for protein synthesis, cellular repair, and fat metabolism.',
      'Chronic sleep deprivation (getting less than 6 hours per night) raises levels of cortisol, a catabolic stress hormone that active individuals want to minimize. Elevated cortisol levels increase muscle protein breakdown and make it easier for your body to store visceral fat.',
      'To optimize recovery, practice good sleep hygiene: keep your room cool and dark, avoid screens for 60 minutes before bed, and aim for a consistent sleep schedule to align your circadian rhythm.'
    ],
    takeaways: [
      'Aim for 7 to 9 hours of quality sleep to maximize testosterone and growth hormone output.',
      'Take rest days seriously. Rebuilding muscle takes 48 hours per muscle group.',
      'Active recovery (light walking, stretching) improves blood flow, helping flush waste products.',
      'High stress and poor sleep can reduce strength gains by up to 30% over time.'
    ]
  }
];

export const LearnScreen: React.FC<LearnScreenProps> = ({ onNavigate }) => {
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

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Exercise' | 'Diet' | 'Recovery'>('All');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const filteredArticles = articles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.tagline.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div id="learn-screen" className="min-h-screen bg-[#020617] text-slate-100 flex font-sans select-none pb-24 lg:pb-12 animate-in fade-in duration-300">
      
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

            {/* Learn (Active Highlight) */}
            <a
              href="#learn"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-teal-500 text-slate-950 font-bold text-sm transition-all shadow-[0_0_15px_rgba(45,212,191,0.2)] cursor-pointer"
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

          {/* Search Input Bar */}
          <div className="flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fitness articles & guides..."
              className="w-full pl-10 pr-4 py-2 bg-slate-850 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
            />
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8 animate-in fade-in duration-300">
          
          {/* Page Titles */}
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight flex items-center gap-2">
              <span>Fitness & Diet Knowledge</span>
              <span className="text-teal-400"><BookOpen className="w-6 h-6" /></span>
            </h1>
            <p className="text-slate-400 text-sm sm:text-base">
              Learn the science behind effective workout routines, healthy nutrition targets, and metabolic recovery.
            </p>
          </div>

          {/* Category Pills Row */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            {['All', 'Exercise', 'Diet', 'Recovery'].map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as any)}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${isActive
                      ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-900/20'
                      : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-850 hover:text-white'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Articles Grid layout */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((art) => {
                const categoryColors: Record<string, string> = {
                  Exercise: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
                  Diet: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
                  Recovery: 'bg-pink-500/10 border-pink-500/30 text-pink-400'
                };
                const colorClass = categoryColors[art.category] || 'bg-slate-800 border-slate-700 text-slate-350';

                return (
                  <div 
                    key={art.id} 
                    className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl hover:border-teal-500/40 hover:shadow-[0_0_20px_rgba(45,212,191,0.15)] transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Cover Image */}
                      <div className="h-48 w-full overflow-hidden relative">
                        <img 
                          src={art.image} 
                          alt={art.title} 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                        <span className={`absolute bottom-4 left-4 text-3xs font-extrabold px-2.5 py-0.5 rounded-full border uppercase ${colorClass}`}>
                          {art.category}
                        </span>
                        <span className="absolute bottom-4 right-4 text-3xs font-bold bg-slate-950/80 text-slate-300 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{art.readTime}</span>
                        </span>
                      </div>

                      {/* Content details */}
                      <div className="p-6 space-y-3">
                        <h3 className="text-lg font-black text-slate-100 hover:text-teal-400 transition-colors line-clamp-1">
                          {art.title}
                        </h3>
                        <p className="text-teal-400/90 text-2xs font-extrabold uppercase tracking-wider block">
                          {art.tagline}
                        </p>
                        <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                          {art.summary}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="p-6 pt-0 border-t border-slate-800/40 flex justify-end">
                      <button
                        onClick={() => setSelectedArticle(art)}
                        className="text-xs font-bold text-teal-400 hover:text-teal-350 flex items-center gap-1 cursor-pointer group"
                      >
                        <span>Read Guide</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-24 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-800/60 flex items-center justify-center text-slate-500 mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-300">No guides found matching "{searchQuery}"</h3>
                <p className="text-slate-500 text-sm max-w-sm mx-auto mt-1">Try refining your keyword or switching categories.</p>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop with blur */}
          <div 
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity"
            onClick={() => setSelectedArticle(null)}
          />
          
          {/* Modal content body */}
          <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-lg flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            
            {/* Cover Image */}
            <div className="h-56 sm:h-72 w-full overflow-hidden relative shrink-0">
              <img 
                src={selectedArticle.image} 
                alt={selectedArticle.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
              
              {/* Close Button */}
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/80 border border-slate-850 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="text-3xs font-extrabold bg-teal-400 text-slate-950 px-2.5 py-0.5 rounded-full uppercase">
                  {selectedArticle.category}
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-slate-100 leading-tight">
                  {selectedArticle.title}
                </h2>
              </div>
            </div>

            {/* Article Content Area */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
              
              {/* Tagline */}
              <p className="text-teal-400 text-sm font-bold uppercase tracking-wide leading-relaxed italic border-l-2 border-teal-500 pl-4">
                "{selectedArticle.tagline}"
              </p>

              {/* Main Content Paragraphs */}
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedArticle.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Curated Takeaway Bullets */}
              <div className="pt-6 border-t border-slate-800 space-y-3.5">
                <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">Key Takeaways Checklist</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedArticle.takeaways.map((takeaway, idx) => (
                    <div 
                      key={idx}
                      className="bg-slate-950/50 border border-slate-800/80 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-slate-300 leading-normal"
                    >
                      <Sparkles className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-950/50 border-t border-slate-800/60 flex justify-end shrink-0">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-6 py-2 bg-teal-500 text-slate-950 text-xs font-bold rounded-lg hover:bg-teal-400 transition-all cursor-pointer"
              >
                Done Reading
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Fixed Mobile Bottom Navigation Bar */}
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
