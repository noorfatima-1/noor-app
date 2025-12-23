'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Mic, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface AISearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: () => void;
  isSearching?: boolean;
}

export default function AISearchBar({
  value,
  onChange,
  onSearch,
  isSearching = false,
}: AISearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showAIHint, setShowAIHint] = useState(true);

  useEffect(() => {
    if (value.length > 0) {
      setShowAIHint(false);
    } else {
      const timer = setTimeout(() => setShowAIHint(true), 500);
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
        isFocused ? 'shadow-lg shadow-emerald-500/20' : 'shadow-md'
      }`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Animated border */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: isFocused
            ? 'linear-gradient(90deg, #10b981, #6366f1, #10b981)'
            : 'transparent',
          backgroundSize: '200% 100%',
          padding: 2,
        }}
        animate={
          isFocused
            ? {
                backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'],
              }
            : {}
        }
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />

      <div className="relative bg-white rounded-2xl m-[2px] flex items-center">
        {/* Search icon / AI indicator */}
        <motion.div
          className="pl-4 pr-2"
          animate={isSearching ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.6, repeat: Infinity }}
        >
          {isSearching ? (
            <motion.div className="relative">
              <Sparkles className="w-5 h-5 text-emerald-500" />
              <motion.div
                className="absolute inset-0 bg-emerald-400 rounded-full blur-md opacity-50"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.div>
          ) : (
            <Search className="w-5 h-5 text-slate-400" />
          )}
        </motion.div>

        {/* Input */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={(e) => e.key === 'Enter' && onSearch?.()}
          placeholder="Search foods..."
          className="flex-1 py-4 pr-4 text-slate-800 placeholder-slate-400 outline-none bg-transparent"
        />

        {/* AI Hint */}
        <AnimatePresence>
          {showAIHint && !value && (
            <motion.div
              className="absolute left-12 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-indigo-500 text-white text-xs px-2 py-1 rounded-full"
                animate={{
                  scale: [1, 1.02, 1],
                  boxShadow: [
                    '0 0 10px rgba(16, 185, 129, 0.3)',
                    '0 0 20px rgba(16, 185, 129, 0.5)',
                    '0 0 10px rgba(16, 185, 129, 0.3)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-3 h-3" />
                <span>AI Powered</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clear / Mic button */}
        <div className="pr-4 flex items-center gap-2">
          <AnimatePresence>
            {value && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileTap={{ scale: 0.8 }}
                onClick={() => onChange('')}
                className="p-1 rounded-full hover:bg-slate-100"
              >
                <X className="w-4 h-4 text-slate-400" />
              </motion.button>
            )}
          </AnimatePresence>

          <motion.button
            className="p-2 rounded-full bg-emerald-50 hover:bg-emerald-100"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Mic className="w-4 h-4 text-emerald-500" />
          </motion.button>
        </div>
      </div>

      {/* Searching indicator */}
      <AnimatePresence>
        {isSearching && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 via-indigo-500 to-emerald-500"
            style={{ backgroundSize: '200% 100%' }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              backgroundPosition: ['0% 0%', '100% 0%'],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
