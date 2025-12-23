'use client';

import { motion } from 'framer-motion';
import { Plus, Flame } from 'lucide-react';

interface FoodCardProps {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  emoji: string;
  onAdd?: () => void;
  delay?: number;
}

export default function FoodCard({
  name,
  calories,
  protein,
  carbs,
  fat,
  emoji,
  onAdd,
  delay = 0,
}: FoodCardProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-4 card-shadow press-effect flex items-center gap-4"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 25,
        delay,
      }}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Food emoji */}
      <motion.div
        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center text-3xl"
        whileHover={{ scale: 1.1, rotate: 10 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        {emoji}
      </motion.div>

      {/* Food info */}
      <div className="flex-1">
        <h3 className="font-semibold text-slate-800">{name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex items-center gap-1">
            <Flame className="w-3 h-3 text-orange-500" />
            <span className="text-sm text-slate-500">{calories} cal</span>
          </div>
          <span className="text-slate-300">|</span>
          <span className="text-xs text-slate-400">
            P: {protein}g • C: {carbs}g • F: {fat}g
          </span>
        </div>
      </div>

      {/* Add button */}
      <motion.button
        className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center"
        onClick={onAdd}
        whileHover={{ scale: 1.1, backgroundColor: '#10b981' }}
        whileTap={{ scale: 0.9 }}
      >
        <Plus className="w-5 h-5 text-emerald-500 hover:text-white transition-colors" />
      </motion.button>
    </motion.div>
  );
}
