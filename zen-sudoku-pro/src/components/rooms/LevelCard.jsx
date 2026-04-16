import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, CheckCircle2, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LevelCard({ roomId, levelId, isCompleted, isUnlocked, isLocked, index }) {
  if (isLocked) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.005, duration: 0.2 }}
        className="aspect-square rounded-full flex flex-col items-center justify-center gap-0.5 opacity-40"
        style={{ background: '#9CA3AF' }}
      >
        <Lock className="w-2.5 h-2.5 text-white" />
        <span className="text-[9px] text-white font-bold">{levelId}</span>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.005, duration: 0.2 }}
    >
      <Link
        to={`/game/${roomId}/${levelId}/1`}
        className="aspect-square rounded-full flex flex-col items-center justify-center gap-0.5 transition-all duration-200 hover:scale-110 active:scale-95"
        style={isCompleted
          ? { background: 'linear-gradient(135deg, #10B981, #34D399)' }
          : { background: 'linear-gradient(135deg, #3B82F6, #60A5FA)' }
        }
      >
        {isCompleted ? (
          <CheckCircle2 className="w-3.5 h-3.5 text-white" />
        ) : (
          <span className="text-xs font-bold text-white font-mono">{levelId}</span>
        )}
      </Link>
    </motion.div>
  );
}