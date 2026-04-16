import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Crown, CheckCircle2 } from 'lucide-react';
import { getDifficulty } from '@/lib/sudokuEngine';
import { motion } from 'framer-motion';

export default function RoomCard({ roomId, progress, isLocked, index }) {
  const completedLevels = progress || 0;
  const percentage = Math.round((completedLevels / 100) * 100); // 100 puzzles per room
  const { label: difficulty } = getDifficulty(roomId);

  const diffColors = {
    Easy: 'from-emerald-500 to-teal-600',
    Medium: 'from-amber-500 to-orange-600',
    Hard: 'from-orange-500 to-red-600',
    Expert: 'from-red-500 to-rose-700',
  };

  const diffBg = {
    Easy: 'bg-emerald-500/8',
    Medium: 'bg-amber-500/8',
    Hard: 'bg-orange-500/8',
    Expert: 'bg-red-500/8',
  };

  if (isLocked) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.01, duration: 0.3 }}
        className="relative rounded-2xl glass p-4 flex flex-col items-center justify-center min-h-[120px] opacity-40"
      >
        <Lock className="w-5 h-5 text-muted-foreground mb-2" />
        <span className="text-xs text-muted-foreground font-medium">Room {roomId}</span>
        <div className="absolute top-2 right-2">
          <Crown className="w-3 h-3 text-accent" />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.01, duration: 0.3 }}
    >
      <Link to={`/room/${roomId}`} className="block group">
        <div className="
          relative rounded-2xl glass neu-card p-4 min-h-[120px]
          hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10
          transition-all duration-200
        ">
          {/* Gradient border glow on hover */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))' }} />

          {completedLevels === 100 && (
            <div className="absolute top-2 right-2 z-10">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
          )}

          <div className="text-2xl font-black mb-0.5 gradient-text">{roomId}</div>
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-3">
            {difficulty}
          </div>

          {/* Progress bar – gradient blue */}
          <div className="w-full h-1.5 rounded-full bg-border/60 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${percentage}%`,
                background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)',
              }}
            />
          </div>
          <div className="text-[10px] text-muted-foreground mt-1.5 font-medium">
            {completedLevels}/100
          </div>
        </div>
      </Link>
    </motion.div>
  );
}