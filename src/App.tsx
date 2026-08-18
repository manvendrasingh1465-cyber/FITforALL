import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenName, TransitionType } from './types';
import { HomeScreen } from './components/HomeScreen';
import { QuizScreen } from './components/QuizScreen';
import { ExploreWorkoutsScreen } from './components/ExploreWorkoutsScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { NutritionScreen } from './components/NutritionScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { LearnScreen } from './components/LearnScreen';
import { CommunityScreen } from './components/CommunityScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('FitForAll | Home');
  const [transition, setTransition] = useState<TransitionType>('none');

  const handleNavigate = (nextScreen: ScreenName, transitionType: TransitionType = 'none') => {
    setTransition(transitionType);
    setCurrentScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const getVariants = (type: TransitionType) => {
    switch (type) {
      case 'push':
        return {
          initial: { x: '100%', opacity: 1 },
          animate: { x: 0, opacity: 1 },
          exit: { x: '-25%', opacity: 0.9 },
        };
      case 'push_back':
        return {
          initial: { x: '-100%', opacity: 1 },
          animate: { x: 0, opacity: 1 },
          exit: { x: '25%', opacity: 0.9 },
        };
      case 'slide_up':
        return {
          initial: { y: '100%', opacity: 1 },
          animate: { y: 0, opacity: 1 },
          exit: { y: '-100%', opacity: 0.9 },
        };
      case 'none':
      default:
        return {
          initial: { opacity: 1 },
          animate: { opacity: 1 },
          exit: { opacity: 1 },
        };
    }
  };

  const getTransitionConfig = (type: TransitionType) => {
    if (type === 'none') {
      return { duration: 0 };
    }
    return {
      type: 'spring' as const,
      stiffness: 300,
      damping: 30,
      mass: 0.8,
    };
  };

  const variants = getVariants(transition);
  const transitionConfig = getTransitionConfig(transition);

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-[#020617] text-slate-100">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentScreen}
          initial={variants.initial}
          animate={variants.animate}
          exit={variants.exit}
          transition={transitionConfig}
          className="w-full min-h-screen"
        >
          {currentScreen === 'FitForAll | Home' && (
            <HomeScreen onNavigate={handleNavigate} />
          )}
          {currentScreen === 'FitForAll | Personalization Quiz' && (
            <QuizScreen onNavigate={handleNavigate} />
          )}
          {(currentScreen === 'FitForAll | Explore Workouts' || currentScreen === 'FitForAll | Explore Exercises') && (
            <ExploreWorkoutsScreen 
              onNavigate={handleNavigate} 
              initialTab={currentScreen === 'FitForAll | Explore Exercises' ? 'exercises' : 'workouts'} 
            />
          )}
          {currentScreen === 'FitForAll | Dashboard' && (
            <DashboardScreen onNavigate={handleNavigate} />
          )}
          {currentScreen === 'FitForAll | Nutrition' && (
            <NutritionScreen onNavigate={handleNavigate} />
          )}
          {currentScreen === 'FitForAll | Profile' && (
            <ProfileScreen onNavigate={handleNavigate} />
          )}
          {currentScreen === 'FitForAll | Learn' && (
            <LearnScreen onNavigate={handleNavigate} />
          )}
          {currentScreen === 'FitForAll | Community' && (
            <CommunityScreen onNavigate={handleNavigate} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
