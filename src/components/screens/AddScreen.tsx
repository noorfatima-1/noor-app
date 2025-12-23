'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  Camera,
  Scan,
  PenLine,
  Sparkles,
  X,
  Check,
  ChevronDown,
  Flame,
} from 'lucide-react';
import AISearchBar from '../AISearchBar';

const mealTypes = [
  { id: 'breakfast', label: 'Breakfast', icon: '🌅', time: 'Morning' },
  { id: 'lunch', label: 'Lunch', icon: '☀️', time: 'Afternoon' },
  { id: 'dinner', label: 'Dinner', icon: '🌙', time: 'Evening' },
  { id: 'snack', label: 'Snack', icon: '🍿', time: 'Anytime' },
];

const quickAddFoods = [
  { name: 'Apple', calories: 95, emoji: '🍎' },
  { name: 'Banana', calories: 105, emoji: '🍌' },
  { name: 'Coffee', calories: 5, emoji: '☕' },
  { name: 'Water', calories: 0, emoji: '💧' },
  { name: 'Protein Bar', calories: 200, emoji: '🍫' },
  { name: 'Orange', calories: 62, emoji: '🍊' },
];

export default function AddScreen() {
  const [selectedMeal, setSelectedMeal] = useState('lunch');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMealPicker, setShowMealPicker] = useState(false);
  const [addedFood, setAddedFood] = useState<string | null>(null);

  const handleQuickAdd = (foodName: string) => {
    setAddedFood(foodName);
    setTimeout(() => setAddedFood(null), 2000);
  };

  const currentMeal = mealTypes.find((m) => m.id === selectedMeal);

  return (
    <motion.div
      className="pb-24 min-h-screen"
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
          Log Food
        </motion.h1>
        <motion.p
          className="text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Track what you eat
        </motion.p>
      </div>

      {/* Meal Type Selector */}
      <div className="px-6 mb-6">
        <motion.button
          className="w-full flex items-center justify-between p-4 bg-white rounded-2xl card-shadow"
          onClick={() => setShowMealPicker(!showMealPicker)}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{currentMeal?.icon}</span>
            <div className="text-left">
              <p className="font-semibold text-slate-800">{currentMeal?.label}</p>
              <p className="text-sm text-slate-500">{currentMeal?.time}</p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: showMealPicker ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-5 h-5 text-slate-400" />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {showMealPicker && (
            <motion.div
              className="mt-2 bg-white rounded-2xl card-shadow overflow-hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              {mealTypes.map((meal, index) => (
                <motion.button
                  key={meal.id}
                  className={`w-full flex items-center gap-3 p-4 ${
                    meal.id === selectedMeal ? 'bg-emerald-50' : 'hover:bg-slate-50'
                  } ${index !== mealTypes.length - 1 ? 'border-b border-slate-100' : ''}`}
                  onClick={() => {
                    setSelectedMeal(meal.id);
                    setShowMealPicker(false);
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-xl">{meal.icon}</span>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-slate-800">{meal.label}</p>
                    <p className="text-xs text-slate-500">{meal.time}</p>
                  </div>
                  {meal.id === selectedMeal && (
                    <Check className="w-5 h-5 text-emerald-500" />
                  )}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Search Bar */}
      <div className="px-6 mb-6">
        <AISearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      {/* Add Methods */}
      <div className="px-6 mb-6">
        <motion.div
          className="grid grid-cols-3 gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            className="flex flex-col items-center p-4 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl text-white card-shadow"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-6 h-6 mb-2" />
            </motion.div>
            <span className="text-sm font-medium">AI Scan</span>
          </motion.button>

          <motion.button
            className="flex flex-col items-center p-4 bg-white rounded-2xl card-shadow"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            <Scan className="w-6 h-6 mb-2 text-indigo-500" />
            <span className="text-sm font-medium text-slate-700">Barcode</span>
          </motion.button>

          <motion.button
            className="flex flex-col items-center p-4 bg-white rounded-2xl card-shadow"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            <Camera className="w-6 h-6 mb-2 text-amber-500" />
            <span className="text-sm font-medium text-slate-700">Photo</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Manual Entry */}
      <div className="px-6 mb-6">
        <motion.button
          className="w-full flex items-center justify-center gap-2 p-4 bg-white rounded-2xl card-shadow border-2 border-dashed border-slate-200"
          whileHover={{ borderColor: '#10b981', scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <PenLine className="w-5 h-5 text-slate-400" />
          <span className="font-medium text-slate-600">Manual Entry</span>
        </motion.button>
      </div>

      {/* Quick Add */}
      <div className="px-6">
        <motion.h3
          className="text-sm font-medium text-slate-600 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Quick Add
        </motion.h3>

        <div className="grid grid-cols-2 gap-3">
          {quickAddFoods.map((food, index) => (
            <motion.button
              key={food.name}
              className="relative flex items-center gap-3 p-4 bg-white rounded-2xl card-shadow overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleQuickAdd(food.name)}
            >
              <motion.span
                className="text-2xl"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                {food.emoji}
              </motion.span>
              <div className="text-left flex-1">
                <p className="font-medium text-slate-800">{food.name}</p>
                <div className="flex items-center gap-1">
                  <Flame className="w-3 h-3 text-orange-400" />
                  <span className="text-xs text-slate-500">{food.calories} cal</span>
                </div>
              </div>

              {/* Added animation */}
              <AnimatePresence>
                {addedFood === food.name && (
                  <motion.div
                    className="absolute inset-0 bg-emerald-500 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: 'spring' }}
                    >
                      <Check className="w-8 h-8 text-white" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {addedFood && (
          <motion.div
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{addedFood} added to {currentMeal?.label}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
