'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface NutrientCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  max: number;
  unit: string;
  color: string;
  delay?: number;
}

export default function NutrientCard({
  icon: Icon,
  label,
  value,
  max,
  unit,
  color,
  delay = 0,
}: NutrientCardProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <motion.div
      className="bg-white rounded-2xl p-4 card-shadow press-effect"
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 25,
        delay,
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center gap-3 mb-3">
        <motion.div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
          whileHover={{ rotate: 10, scale: 1.1 }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </motion.div>
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="text-lg font-semibold text-slate-800">
            {value}
            <span className="text-sm font-normal text-slate-400 ml-1">{unit}</span>
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: delay + 0.3 }}
        />
      </div>

      <div className="flex justify-between mt-2">
        <span className="text-xs text-slate-400">{Math.round(percentage)}%</span>
        <span className="text-xs text-slate-400">{max}{unit}</span>
      </div>
    </motion.div>
  );
}
