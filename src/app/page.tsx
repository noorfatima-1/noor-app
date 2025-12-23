'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SplashScreen from '@/components/SplashScreen';
import AppIcon from '@/components/AppIcon';
import BottomNav from '@/components/BottomNav';
import HomeScreen from '@/components/screens/HomeScreen';
import SearchScreen from '@/components/screens/SearchScreen';
import AddScreen from '@/components/screens/AddScreen';
import StatsScreen from '@/components/screens/StatsScreen';
import ProfileScreen from '@/components/screens/ProfileScreen';

type AppState = 'desktop' | 'splash' | 'app';

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -20 },
};

const pageTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
};

// Pre-defined positions to avoid hydration mismatch
const bubblePositions = [
  { left: 10, top: 15, duration: 6, delay: 0.2 },
  { left: 85, top: 25, duration: 7, delay: 0.5 },
  { left: 45, top: 70, duration: 8, delay: 0.8 },
  { left: 20, top: 50, duration: 5, delay: 0.3 },
  { left: 70, top: 10, duration: 9, delay: 1.0 },
  { left: 55, top: 85, duration: 6, delay: 0.6 },
  { left: 30, top: 35, duration: 7, delay: 0.4 },
  { left: 90, top: 60, duration: 8, delay: 0.9 },
  { left: 15, top: 80, duration: 5, delay: 0.1 },
  { left: 60, top: 45, duration: 6, delay: 0.7 },
  { left: 5, top: 5, duration: 7, delay: 1.2 },
  { left: 75, top: 90, duration: 8, delay: 0.3 },
  { left: 40, top: 20, duration: 5, delay: 0.5 },
  { left: 95, top: 40, duration: 9, delay: 0.8 },
  { left: 25, top: 65, duration: 6, delay: 1.1 },
  { left: 80, top: 5, duration: 7, delay: 0.2 },
  { left: 50, top: 55, duration: 8, delay: 0.6 },
  { left: 35, top: 95, duration: 5, delay: 0.9 },
  { left: 65, top: 30, duration: 6, delay: 0.4 },
  { left: 12, top: 42, duration: 7, delay: 1.0 },
];

export default function Home() {
  const [appState, setAppState] = useState<AppState>('desktop');
  const [activeTab, setActiveTab] = useState('home');
  const [isClosing, setIsClosing] = useState(false);

  const handleAppOpen = () => {
    setAppState('splash');
  };

  const handleSplashComplete = () => {
    setAppState('app');
  };

  const handleCloseApp = () => {
    setIsClosing(true);
    setTimeout(() => {
      setAppState('desktop');
      setIsClosing(false);
      setActiveTab('home');
    }, 500);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'search':
        return <SearchScreen />;
      case 'add':
        return <AddScreen />;
      case 'stats':
        return <StatsScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 flex items-center justify-center">
      {/* Phone Frame */}
      <div className="relative w-full max-w-[430px] h-[932px] max-h-[100vh] bg-black rounded-[55px] p-3 shadow-2xl overflow-hidden">
        {/* Phone screen */}
        <div className="relative w-full h-full bg-slate-50 rounded-[45px] overflow-hidden">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[126px] h-[34px] bg-black rounded-b-3xl z-50" />

          {/* Time bar */}
          <div className="absolute top-0 left-0 right-0 h-12 z-40 flex items-center justify-between px-8 pt-1">
            <span className="text-sm font-semibold text-slate-800">9:41</span>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3C8.5 3 5.4 4.6 3.4 7.1L2 5.7C4.4 2.7 8 1 12 1s7.6 1.7 10 4.7l-1.4 1.4C18.6 4.6 15.5 3 12 3zM12 7c-2.3 0-4.4 1-5.8 2.5L4.8 8c1.8-2 4.4-3.3 7.2-3.3s5.4 1.3 7.2 3.3l-1.4 1.5C16.4 8 14.3 7 12 7zm0 4c-1.3 0-2.4.5-3.3 1.4L7.3 11c1.2-1.2 2.9-2 4.7-2s3.5.8 4.7 2l-1.4 1.4C14.4 11.5 13.3 11 12 11zm0 4c-.6 0-1.1.2-1.5.6l1.5 1.9 1.5-1.9c-.4-.4-.9-.6-1.5-.6z"/>
              </svg>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 22V8c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v14H2zm18-12H4v10h16V10z"/>
              </svg>
              <div className="w-6 h-3 bg-slate-800 rounded-sm relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-2 bg-emerald-500 rounded-sm" />
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {appState === 'desktop' && (
              <motion.div
                key="desktop"
                className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 pt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-30">
                  {bubblePositions.map((bubble, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-32 h-32 bg-white/10 rounded-full blur-xl"
                      style={{
                        left: `${bubble.left}%`,
                        top: `${bubble.top}%`,
                      }}
                      animate={{
                        x: [0, 30, 0],
                        y: [0, -20, 0],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: bubble.duration,
                        repeat: Infinity,
                        delay: bubble.delay,
                      }}
                    />
                  ))}
                </div>

                {/* App Grid */}
                <div className="relative z-10 grid grid-cols-4 gap-6 p-8">
                  {/* Placeholder apps */}
                  {['📱', '📷', '🎵', '📧', '🗓️', '⚙️', '🌍', '📝'].map((emoji, i) => (
                    <motion.div
                      key={i}
                      className="flex flex-col items-center gap-1"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 0.7, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div className="w-14 h-14 rounded-[16px] bg-white/20 backdrop-blur flex items-center justify-center text-2xl">
                        {emoji}
                      </div>
                      <span className="text-xs text-white/70">App</span>
                    </motion.div>
                  ))}

                  {/* Noor App */}
                  <div className="col-span-4 flex justify-center mt-8">
                    <AppIcon size={72} onClick={handleAppOpen} />
                  </div>
                </div>

                {/* Home indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/50 rounded-full" />
              </motion.div>
            )}

            {appState === 'splash' && (
              <SplashScreen key="splash" onComplete={handleSplashComplete} />
            )}

            {appState === 'app' && (
              <motion.div
                key="app"
                className={`absolute inset-0 bg-slate-50 pt-14 overflow-y-auto ${
                  isClosing ? 'pointer-events-none' : ''
                }`}
                initial={{ opacity: 0, scale: 0.9, borderRadius: 100 }}
                animate={{ opacity: 1, scale: 1, borderRadius: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              >
                {/* Close button */}
                <motion.button
                  className="absolute top-14 right-4 z-50 w-8 h-8 rounded-full bg-slate-200/80 flex items-center justify-center"
                  onClick={handleCloseApp}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <svg className="w-4 h-4 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </motion.button>

                {/* Screen content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    {renderScreen()}
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Navigation */}
                <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

                {/* Home indicator */}
                <div className="fixed bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-300 rounded-full z-50" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Instructions */}
      <motion.div
        className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <p className="text-sm text-slate-600">
          {appState === 'desktop' ? 'Click on the Noor app to open' : 'Explore the nutrition app'}
        </p>
      </motion.div>
    </main>
  );
}
