'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10"
            style={{
              width: 100 + i * 50,
              height: 100 + i * 50,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      {/* Logo */}
      <motion.div
        className="relative mb-8"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 15,
          duration: 1,
        }}
      >
        <motion.div
          className="w-32 h-32 rounded-[28%] bg-white/20 backdrop-blur-xl flex items-center justify-center shadow-2xl"
          animate={{
            boxShadow: [
              '0 0 30px rgba(255,255,255,0.3)',
              '0 0 60px rgba(255,255,255,0.5)',
              '0 0 30px rgba(255,255,255,0.3)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg viewBox="0 0 100 100" className="w-20 h-20" fill="none">
            <motion.path
              d="M25 75V25L50 55L75 25V75"
              stroke="white"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
            />
            <motion.path
              d="M72 20C72 20 80 28 80 36C80 44 72 48 72 48C72 48 64 44 64 36C64 28 72 20 72 20Z"
              fill="white"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 1.8 }}
            />
            <motion.path
              d="M72 48L72 55"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.3, delay: 2.2 }}
            />
          </svg>
        </motion.div>

        {/* Orbiting particles */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-white rounded-full"
            style={{
              top: '50%',
              left: '50%',
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <motion.div
              className="absolute w-2 h-2 bg-white rounded-full"
              style={{
                transform: `translateX(${50 + i * 15}px)`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* App name */}
      <motion.h1
        className="text-5xl font-bold text-white mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        Noor
      </motion.h1>

      <motion.p
        className="text-white/80 text-lg mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        Your Nutrition Companion
      </motion.p>

      {/* Progress bar */}
      <motion.div
        className="w-48 h-1 bg-white/30 rounded-full overflow-hidden"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="h-full bg-white rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </motion.div>

      {/* Loading text */}
      <motion.div
        className="mt-4 flex items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-white/70 text-sm">Loading</span>
        <div className="flex gap-1 ml-1">
          <span className="w-1 h-1 bg-white/70 rounded-full ai-dot" />
          <span className="w-1 h-1 bg-white/70 rounded-full ai-dot" />
          <span className="w-1 h-1 bg-white/70 rounded-full ai-dot" />
        </div>
      </motion.div>
    </motion.div>
  );
}
