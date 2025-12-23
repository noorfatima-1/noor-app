'use client';

import { motion } from 'framer-motion';
import { Home, Search, PlusCircle, BarChart3, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'search', icon: Search, label: 'Search' },
  { id: 'add', icon: PlusCircle, label: 'Add' },
  { id: 'stats', icon: BarChart3, label: 'Stats' },
  { id: 'profile', icon: User, label: 'Profile' },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <motion.nav
      className="fixed bottom-0 left-0 right-0 z-40 glass safe-area-bottom"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="max-w-lg mx-auto px-2 py-2 flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const isAddButton = tab.id === 'add';

          if (isAddButton) {
            return (
              <motion.button
                key={tab.id}
                className="relative -mt-8"
                onClick={() => onTabChange(tab.id)}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div
                  className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  animate={
                    isActive
                      ? {
                          boxShadow: [
                            '0 4px 15px rgba(16, 185, 129, 0.4)',
                            '0 4px 25px rgba(16, 185, 129, 0.6)',
                            '0 4px 15px rgba(16, 185, 129, 0.4)',
                          ],
                        }
                      : {}
                  }
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                </motion.div>
              </motion.button>
            );
          }

          return (
            <motion.button
              key={tab.id}
              className="relative flex flex-col items-center py-2 px-4"
              onClick={() => onTabChange(tab.id)}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  y: isActive ? -2 : 0,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <Icon
                  className={`w-6 h-6 transition-colors duration-200 ${
                    isActive ? 'text-emerald-500' : 'text-slate-400'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </motion.div>

              <motion.span
                className={`text-xs mt-1 transition-colors duration-200 ${
                  isActive ? 'text-emerald-500 font-medium' : 'text-slate-400'
                }`}
                animate={{ opacity: isActive ? 1 : 0.7 }}
              >
                {tab.label}
              </motion.span>

              {isActive && (
                <motion.div
                  className="absolute -bottom-1 w-1 h-1 rounded-full bg-emerald-500"
                  layoutId="activeIndicator"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
