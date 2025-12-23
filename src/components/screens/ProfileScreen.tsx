'use client';

import { motion } from 'framer-motion';
import {
  User,
  Settings,
  Bell,
  Moon,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Target,
  Scale,
  Ruler,
  Flame,
  Award,
} from 'lucide-react';

const menuItems = [
  { icon: Target, label: 'Goals', description: 'Set your nutrition goals', color: '#10b981' },
  { icon: Bell, label: 'Notifications', description: 'Manage reminders', color: '#f59e0b' },
  { icon: Moon, label: 'Appearance', description: 'Dark mode & themes', color: '#6366f1' },
  { icon: Shield, label: 'Privacy', description: 'Data & security', color: '#3b82f6' },
  { icon: HelpCircle, label: 'Help & Support', description: 'FAQs and contact', color: '#8b5cf6' },
];

const stats = [
  { icon: Scale, label: 'Weight', value: '68 kg', color: '#10b981' },
  { icon: Ruler, label: 'Height', value: '175 cm', color: '#3b82f6' },
  { icon: Flame, label: 'Goal', value: '2000 cal', color: '#f59e0b' },
];

export default function ProfileScreen() {
  return (
    <motion.div
      className="pb-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="px-6 pt-4 pb-6">
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-slate-800">Profile</h1>
          <motion.button
            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Settings className="w-5 h-5 text-slate-600" />
          </motion.button>
        </motion.div>
      </div>

      {/* Profile Card */}
      <div className="px-6 mb-6">
        <motion.div
          className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white card-shadow"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-4xl"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              👩‍💼
            </motion.div>
            <div>
              <motion.h2
                className="text-2xl font-bold"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Sarah Johnson
              </motion.h2>
              <motion.p
                className="text-emerald-100"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Premium Member
              </motion.p>
              <motion.div
                className="flex items-center gap-2 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Award className="w-4 h-4" />
                <span className="text-sm">Level 12 Nutrition Pro</span>
              </motion.div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.3)' }}
              >
                <stat.icon className="w-5 h-5 mx-auto mb-1" />
                <p className="text-lg font-bold">{stat.value}</p>
                <p className="text-xs opacity-80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Achievement Badge */}
      <div className="px-6 mb-6">
        <motion.div
          className="bg-white rounded-2xl p-4 card-shadow flex items-center gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ x: 4 }}
        >
          <motion.div
            className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="text-3xl">🏆</span>
          </motion.div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-800">7 Day Streak Champion!</h3>
            <p className="text-sm text-slate-500">Keep going to unlock more badges</p>
          </div>
          <div className="text-right">
            <motion.div
              className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              <Flame className="w-5 h-5 text-orange-500" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Menu Items */}
      <div className="px-6 mb-6">
        <motion.h3
          className="text-sm font-medium text-slate-500 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Settings
        </motion.h3>

        <div className="bg-white rounded-2xl card-shadow overflow-hidden">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              className={`w-full flex items-center gap-4 p-4 hover:bg-slate-50 ${
                index !== menuItems.length - 1 ? 'border-b border-slate-100' : ''
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.05 }}
              whileTap={{ scale: 0.98, backgroundColor: '#f8fafc' }}
            >
              <motion.div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${item.color}20` }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <item.icon className="w-5 h-5" style={{ color: item.color }} />
              </motion.div>
              <div className="flex-1 text-left">
                <p className="font-medium text-slate-800">{item.label}</p>
                <p className="text-sm text-slate-500">{item.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-6">
        <motion.button
          className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 text-red-500 rounded-2xl font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ scale: 1.02, backgroundColor: '#fef2f2' }}
          whileTap={{ scale: 0.98 }}
        >
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </motion.button>
      </div>

      {/* Version */}
      <motion.p
        className="text-center text-sm text-slate-400 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Noor App v1.0.0
      </motion.p>
    </motion.div>
  );
}
