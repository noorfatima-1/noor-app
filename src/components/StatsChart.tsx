'use client';

import { motion } from 'framer-motion';

interface StatsChartProps {
  data: { day: string; calories: number }[];
  maxCalories: number;
}

export default function StatsChart({ data, maxCalories }: StatsChartProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-6 card-shadow"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-slate-800">Weekly Overview</h3>
        <motion.div
          className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-sm font-medium"
          whileHover={{ scale: 1.05 }}
        >
          This Week
        </motion.div>
      </div>

      <div className="flex items-end justify-between h-40 gap-2">
        {data.map((item, index) => {
          const height = (item.calories / maxCalories) * 100;
          const isToday = index === data.length - 1;

          return (
            <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
              <motion.div
                className="relative w-full max-w-[40px]"
                style={{ height: '100%' }}
              >
                <motion.div
                  className={`absolute bottom-0 w-full rounded-t-lg ${
                    isToday
                      ? 'bg-gradient-to-t from-emerald-500 to-emerald-400'
                      : 'bg-slate-200'
                  }`}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                    ease: 'easeOut',
                  }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: isToday
                      ? '0 4px 15px rgba(16, 185, 129, 0.4)'
                      : '0 4px 10px rgba(0, 0, 0, 0.1)',
                  }}
                />

                {/* Calorie label on hover */}
                <motion.div
                  className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0"
                  whileHover={{ opacity: 1 }}
                >
                  {item.calories} cal
                </motion.div>
              </motion.div>

              <motion.span
                className={`text-xs ${
                  isToday ? 'text-emerald-600 font-semibold' : 'text-slate-400'
                }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
              >
                {item.day}
              </motion.span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="text-sm text-slate-500">Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-slate-200" />
          <span className="text-sm text-slate-500">Previous days</span>
        </div>
      </div>
    </motion.div>
  );
}
