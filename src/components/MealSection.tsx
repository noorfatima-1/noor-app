'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Plus, Utensils } from 'lucide-react';
import { useState } from 'react';
import FoodCard from './FoodCard';

interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  emoji: string;
}

interface MealSectionProps {
  title: string;
  icon: string;
  totalCalories: number;
  foods: Food[];
  onAddFood?: () => void;
  delay?: number;
}

export default function MealSection({
  title,
  icon,
  totalCalories,
  foods,
  onAddFood,
  delay = 0,
}: MealSectionProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.div
      className="mb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
    >
      {/* Header */}
      <motion.button
        className="w-full flex items-center justify-between p-4 bg-white rounded-2xl card-shadow mb-2"
        onClick={() => setIsExpanded(!isExpanded)}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center gap-3">
          <motion.span
            className="text-2xl"
            animate={{ rotate: isExpanded ? 0 : -10 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {icon}
          </motion.span>
          <div className="text-left">
            <h3 className="font-semibold text-slate-800">{title}</h3>
            <p className="text-sm text-slate-500">{foods.length} items • {totalCalories} cal</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center"
            onClick={(e) => {
              e.stopPropagation();
              onAddFood?.();
            }}
            whileHover={{ scale: 1.1, backgroundColor: '#10b981' }}
            whileTap={{ scale: 0.9 }}
          >
            <Plus className="w-4 h-4 text-emerald-500 hover:text-white" />
          </motion.button>

          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </motion.div>
        </div>
      </motion.button>

      {/* Food list */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="space-y-2 pl-4">
              {foods.length > 0 ? (
                foods.map((food, index) => (
                  <FoodCard
                    key={food.id}
                    {...food}
                    delay={index * 0.05}
                  />
                ))
              ) : (
                <motion.div
                  className="flex flex-col items-center justify-center py-8 text-slate-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Utensils className="w-8 h-8 mb-2" />
                  <p className="text-sm">No foods logged yet</p>
                  <motion.button
                    className="mt-2 text-sm text-emerald-500 font-medium"
                    onClick={onAddFood}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    + Add your first food
                  </motion.button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
