'use client';

import { motion } from 'framer-motion';
import { Flame, Droplets, Wheat, Beef, Activity, TrendingUp, Award } from 'lucide-react';
import CircularProgress from '../CircularProgress';
import NutrientCard from '../NutrientCard';
import MealSection from '../MealSection';

const mockMeals = {
  breakfast: [
    { id: '1', name: 'Oatmeal with Berries', calories: 320, protein: 12, carbs: 54, fat: 6, emoji: '🥣' },
    { id: '2', name: 'Greek Yogurt', calories: 150, protein: 15, carbs: 8, fat: 5, emoji: '🥛' },
  ],
  lunch: [
    { id: '3', name: 'Grilled Chicken Salad', calories: 420, protein: 35, carbs: 18, fat: 22, emoji: '🥗' },
    { id: '4', name: 'Whole Grain Bread', calories: 80, protein: 3, carbs: 15, fat: 1, emoji: '🍞' },
  ],
  dinner: [],
  snacks: [
    { id: '5', name: 'Almonds', calories: 160, protein: 6, carbs: 6, fat: 14, emoji: '🥜' },
  ],
};

export default function HomeScreen() {
  const totalCalories = 1130;
  const goalCalories = 2000;
  const remainingCalories = goalCalories - totalCalories;

  return (
    <motion.div
      className="pb-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <motion.div
        className="px-6 pt-4 pb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <motion.p
              className="text-slate-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Good morning
            </motion.p>
            <motion.h1
              className="text-2xl font-bold text-slate-800"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Sarah! 👋
            </motion.h1>
          </div>

          <motion.div
            className="flex items-center gap-2 bg-emerald-50 px-3 py-2 rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-medium text-emerald-700">7 day streak!</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Progress Card */}
      <div className="px-6 mb-6">
        <motion.div
          className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white card-shadow"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
          whileHover={{ y: -4 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 mb-1">Today&apos;s Progress</p>
              <motion.h2
                className="text-4xl font-bold mb-1"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
              >
                {totalCalories}
              </motion.h2>
              <p className="text-emerald-100 text-sm">of {goalCalories} calories</p>

              <motion.div
                className="flex items-center gap-2 mt-4 bg-white/20 rounded-full px-3 py-1.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">{remainingCalories} cal remaining</span>
              </motion.div>
            </div>

            <CircularProgress
              value={totalCalories}
              max={goalCalories}
              size={130}
              strokeWidth={12}
              label="Calories"
              color="#ffffff"
            />
          </div>
        </motion.div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 mb-6">
        <motion.div
          className="flex items-center justify-between mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-lg font-semibold text-slate-800">Nutrients</h2>
          <motion.button
            className="text-sm text-emerald-500 font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            See All
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-2 gap-3">
          <NutrientCard
            icon={Beef}
            label="Protein"
            value={71}
            max={120}
            unit="g"
            color="#ef4444"
            delay={0.5}
          />
          <NutrientCard
            icon={Wheat}
            label="Carbs"
            value={101}
            max={250}
            unit="g"
            color="#f59e0b"
            delay={0.6}
          />
          <NutrientCard
            icon={Droplets}
            label="Fat"
            value={48}
            max={65}
            unit="g"
            color="#3b82f6"
            delay={0.7}
          />
          <NutrientCard
            icon={Activity}
            label="Fiber"
            value={18}
            max={30}
            unit="g"
            color="#8b5cf6"
            delay={0.8}
          />
        </div>
      </div>

      {/* Today's Goal */}
      <div className="px-6 mb-6">
        <motion.div
          className="bg-white rounded-2xl p-4 card-shadow flex items-center gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ x: 4 }}
        >
          <motion.div
            className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Award className="w-6 h-6 text-amber-500" />
          </motion.div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-800">Daily Goal</h3>
            <p className="text-sm text-slate-500">Stay within your calorie limit</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-emerald-500">57%</p>
            <p className="text-xs text-slate-400">complete</p>
          </div>
        </motion.div>
      </div>

      {/* Meals */}
      <div className="px-6">
        <motion.h2
          className="text-lg font-semibold text-slate-800 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Today&apos;s Meals
        </motion.h2>

        <MealSection
          title="Breakfast"
          icon="🌅"
          totalCalories={470}
          foods={mockMeals.breakfast}
          delay={1.1}
        />

        <MealSection
          title="Lunch"
          icon="☀️"
          totalCalories={500}
          foods={mockMeals.lunch}
          delay={1.2}
        />

        <MealSection
          title="Dinner"
          icon="🌙"
          totalCalories={0}
          foods={mockMeals.dinner}
          delay={1.3}
        />

        <MealSection
          title="Snacks"
          icon="🍿"
          totalCalories={160}
          foods={mockMeals.snacks}
          delay={1.4}
        />
      </div>
    </motion.div>
  );
}
