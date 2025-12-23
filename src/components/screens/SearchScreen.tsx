'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Sparkles, Clock, TrendingUp, Scan, Camera } from 'lucide-react';
import AISearchBar from '../AISearchBar';
import FoodCard from '../FoodCard';

const mockFoods = [
  { id: '1', name: 'Grilled Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 4, emoji: '🍗' },
  { id: '2', name: 'Brown Rice', calories: 216, protein: 5, carbs: 45, fat: 2, emoji: '🍚' },
  { id: '3', name: 'Avocado', calories: 160, protein: 2, carbs: 9, fat: 15, emoji: '🥑' },
  { id: '4', name: 'Salmon Fillet', calories: 208, protein: 20, carbs: 0, fat: 13, emoji: '🐟' },
  { id: '5', name: 'Sweet Potato', calories: 103, protein: 2, carbs: 24, fat: 0, emoji: '🍠' },
  { id: '6', name: 'Greek Yogurt', calories: 100, protein: 17, carbs: 6, fat: 1, emoji: '🥛' },
  { id: '7', name: 'Quinoa', calories: 222, protein: 8, carbs: 39, fat: 4, emoji: '🌾' },
  { id: '8', name: 'Eggs (2 large)', calories: 143, protein: 13, carbs: 1, fat: 10, emoji: '🥚' },
];

const recentSearches = ['Chicken salad', 'Protein shake', 'Oatmeal', 'Almonds'];

const popularFoods = [
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Burger', emoji: '🍔' },
  { name: 'Salad', emoji: '🥗' },
  { name: 'Pasta', emoji: '🍝' },
  { name: 'Sushi', emoji: '🍣' },
  { name: 'Smoothie', emoji: '🥤' },
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<typeof mockFoods>([]);
  const [showAITyping, setShowAITyping] = useState(false);

  useEffect(() => {
    if (searchQuery.length > 0) {
      setIsSearching(true);
      setShowAITyping(true);

      const timer = setTimeout(() => {
        const filtered = mockFoods.filter((food) =>
          food.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setResults(filtered.length > 0 ? filtered : mockFoods.slice(0, 4));
        setIsSearching(false);
        setShowAITyping(false);
      }, 1000);

      return () => clearTimeout(timer);
    } else {
      setResults([]);
      setIsSearching(false);
      setShowAITyping(false);
    }
  }, [searchQuery]);

  return (
    <motion.div
      className="pb-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="px-6 pt-4 pb-4">
        <motion.h1
          className="text-2xl font-bold text-slate-800 mb-1"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Search Foods
        </motion.h1>
        <motion.p
          className="text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Find nutrition info for any food
        </motion.p>
      </div>

      {/* Search Bar */}
      <div className="px-6 mb-6">
        <AISearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          isSearching={isSearching}
        />
      </div>

      {/* Quick Actions */}
      <div className="px-6 mb-6">
        <motion.div
          className="flex gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.button
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-white rounded-xl card-shadow"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Scan className="w-5 h-5 text-emerald-500" />
            <span className="font-medium text-slate-700">Scan Barcode</span>
          </motion.button>
          <motion.button
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-white rounded-xl card-shadow"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Camera className="w-5 h-5 text-indigo-500" />
            <span className="font-medium text-slate-700">Scan Food</span>
          </motion.button>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {searchQuery.length === 0 ? (
          <motion.div
            key="suggestions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Recent Searches */}
            <div className="px-6 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-600">Recent Searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, index) => (
                  <motion.button
                    key={search}
                    className="px-4 py-2 bg-white rounded-full card-shadow text-sm text-slate-600"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, backgroundColor: '#f0fdf4' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSearchQuery(search)}
                  >
                    {search}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Popular Foods */}
            <div className="px-6 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <span className="text-sm font-medium text-slate-600">Popular Foods</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {popularFoods.map((food, index) => (
                  <motion.button
                    key={food.name}
                    className="flex flex-col items-center p-4 bg-white rounded-2xl card-shadow"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSearchQuery(food.name)}
                  >
                    <motion.span
                      className="text-3xl mb-2"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      {food.emoji}
                    </motion.span>
                    <span className="text-sm font-medium text-slate-700">{food.name}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* All Foods */}
            <div className="px-6">
              <h3 className="text-sm font-medium text-slate-600 mb-3">Suggested Foods</h3>
              <div className="space-y-2">
                {mockFoods.slice(0, 4).map((food, index) => (
                  <FoodCard key={food.id} {...food} delay={0.5 + index * 0.05} />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            className="px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* AI Typing Indicator */}
            <AnimatePresence>
              {showAITyping && (
                <motion.div
                  className="flex items-center gap-3 mb-4 p-4 bg-gradient-to-r from-emerald-50 to-indigo-50 rounded-2xl"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <motion.div
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-indigo-500 flex items-center justify-center"
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 180, 360],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="w-5 h-5 text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-700">AI is analyzing...</p>
                    <div className="flex gap-1 mt-1">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1 h-3 bg-emerald-400 rounded-full wave-bar"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results */}
            {!isSearching && results.length > 0 && (
              <>
                <motion.p
                  className="text-sm text-slate-500 mb-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Found {results.length} results for &quot;{searchQuery}&quot;
                </motion.p>
                <div className="space-y-2">
                  {results.map((food, index) => (
                    <FoodCard key={food.id} {...food} delay={index * 0.05} />
                  ))}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
