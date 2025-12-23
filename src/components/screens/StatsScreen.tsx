'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Flame, Target, Award, Calendar } from 'lucide-react';
import StatsChart from '../StatsChart';
import CircularProgress from '../CircularProgress';

const weeklyData = [
  { day: 'Mon', calories: 1850 },
  { day: 'Tue', calories: 2100 },
  { day: 'Wed', calories: 1920 },
  { day: 'Thu', calories: 2200 },
  { day: 'Fri', calories: 1780 },
  { day: 'Sat', calories: 2350 },
  { day: 'Sun', calories: 1130 },
];

const streakData = {
  current: 7,
  best: 21,
  thisMonth: 18,
};

const macroGoals = [
  { name: 'Protein', current: 71, goal: 120, color: '#ef4444', unit: 'g' },
  { name: 'Carbs', current: 101, goal: 250, color: '#f59e0b', unit: 'g' },
  { name: 'Fat', current: 48, goal: 65, color: '#3b82f6', unit: 'g' },
];

export default function StatsScreen() {
  const avgCalories = Math.round(
    weeklyData.reduce((sum, d) => sum + d.calories, 0) / weeklyData.length
  );
  const calorieGoal = 2000;
  const isUnderGoal = avgCalories < calorieGoal;

  return (
    <motion.div
      className="pb-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="px-6 pt-4 pb-6">
        <motion.h1
          className="text-2xl font-bold text-slate-800 mb-1"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Statistics
        </motion.h1>
        <motion.p
          className="text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Track your nutrition journey
        </motion.p>
      </div>

      {/* Weekly Chart */}
      <div className="px-6 mb-6">
        <StatsChart data={weeklyData} maxCalories={2500} />
      </div>

      {/* Average Stats */}
      <div className="px-6 mb-6">
        <motion.div
          className="grid grid-cols-2 gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div
            className="bg-white rounded-2xl p-4 card-shadow"
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                isUnderGoal ? 'bg-emerald-50' : 'bg-amber-50'
              }`}>
                {isUnderGoal ? (
                  <TrendingDown className="w-4 h-4 text-emerald-500" />
                ) : (
                  <TrendingUp className="w-4 h-4 text-amber-500" />
                )}
              </div>
              <span className="text-sm text-slate-500">Avg Daily</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{avgCalories}</p>
            <p className="text-xs text-slate-400">calories/day</p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl p-4 card-shadow"
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                <Target className="w-4 h-4 text-indigo-500" />
              </div>
              <span className="text-sm text-slate-500">Goal</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{calorieGoal}</p>
            <p className="text-xs text-slate-400">calories/day</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Streaks */}
      <div className="px-6 mb-6">
        <motion.h3
          className="text-lg font-semibold text-slate-800 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Streaks & Achievements
        </motion.h3>

        <motion.div
          className="grid grid-cols-3 gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-4 text-white text-center card-shadow"
            whileHover={{ y: -4, scale: 1.02 }}
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Flame className="w-8 h-8 mx-auto mb-2" />
            </motion.div>
            <p className="text-2xl font-bold">{streakData.current}</p>
            <p className="text-xs opacity-80">Current Streak</p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl p-4 text-center card-shadow"
            whileHover={{ y: -4, scale: 1.02 }}
          >
            <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-amber-50 flex items-center justify-center">
              <Award className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{streakData.best}</p>
            <p className="text-xs text-slate-400">Best Streak</p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl p-4 text-center card-shadow"
            whileHover={{ y: -4, scale: 1.02 }}
          >
            <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{streakData.thisMonth}</p>
            <p className="text-xs text-slate-400">This Month</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Macro Goals */}
      <div className="px-6 mb-6">
        <motion.h3
          className="text-lg font-semibold text-slate-800 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Macro Goals
        </motion.h3>

        <motion.div
          className="bg-white rounded-2xl p-6 card-shadow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex justify-around">
            {macroGoals.map((macro, index) => (
              <motion.div
                key={macro.name}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <CircularProgress
                  value={macro.current}
                  max={macro.goal}
                  size={80}
                  strokeWidth={8}
                  label={macro.name}
                  color={macro.color}
                  unit={macro.unit}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Monthly Summary */}
      <div className="px-6">
        <motion.h3
          className="text-lg font-semibold text-slate-800 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          This Month
        </motion.h3>

        <motion.div
          className="bg-white rounded-2xl p-4 card-shadow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-500 mb-1">Total Logged</p>
              <p className="text-xl font-bold text-slate-800">52,340</p>
              <p className="text-xs text-slate-400">calories</p>
            </div>
            <div className="text-center p-3 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-500 mb-1">Days Logged</p>
              <p className="text-xl font-bold text-slate-800">18</p>
              <p className="text-xs text-slate-400">out of 20</p>
            </div>
            <div className="text-center p-3 bg-emerald-50 rounded-xl">
              <p className="text-sm text-emerald-600 mb-1">Under Goal</p>
              <p className="text-xl font-bold text-emerald-600">12</p>
              <p className="text-xs text-emerald-500">days</p>
            </div>
            <div className="text-center p-3 bg-amber-50 rounded-xl">
              <p className="text-sm text-amber-600 mb-1">Over Goal</p>
              <p className="text-xl font-bold text-amber-600">6</p>
              <p className="text-xs text-amber-500">days</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
