'use client';

import { motion } from 'framer-motion';

interface AppIconProps {
  size?: number;
  onClick?: () => void;
  showLabel?: boolean;
}

export default function AppIcon({ size = 80, onClick, showLabel = true }: AppIconProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2 cursor-pointer"
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 17,
      }}
    >
      <motion.div
        className="relative rounded-[22%] overflow-hidden card-shadow"
        style={{ width: size, height: size }}
        whileHover={{ scale: 1.05, rotate: 2 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600" />

        {/* Decorative circles */}
        <motion.div
          className="absolute -top-4 -right-4 w-16 h-16 bg-white/20 rounded-full blur-sm"
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-6 -left-6 w-20 h-20 bg-white/10 rounded-full blur-sm"
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Noor Logo - Stylized N with leaf */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 100 100"
            className="w-[60%] h-[60%]"
            fill="none"
          >
            {/* Letter N */}
            <motion.path
              d="M25 75V25L50 55L75 25V75"
              stroke="white"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
            />

            {/* Leaf accent */}
            <motion.path
              d="M72 20C72 20 80 28 80 36C80 44 72 48 72 48C72 48 64 44 64 36C64 28 72 20 72 20Z"
              fill="white"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            />

            {/* Leaf stem */}
            <motion.path
              d="M72 48L72 55"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.3, delay: 1.5 }}
            />
          </svg>
        </div>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent"
          initial={{ x: '-100%', y: '-100%' }}
          animate={{ x: '100%', y: '100%' }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {showLabel && (
        <motion.span
          className="text-sm font-medium text-slate-700"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Noor
        </motion.span>
      )}
    </motion.div>
  );
}
