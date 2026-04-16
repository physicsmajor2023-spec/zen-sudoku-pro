import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, ArrowRight, RotateCcw, Clock, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GameCompleteModal({ roomId, puzzleId, time, mistakes, onNext, onReplay }) {
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className="bg-card rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border border-border/50"
      >
        <div className="mb-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/25 mb-4">
            <Trophy className="w-8 h-8 text-white" />
          </div>
        </div>

        <h2 className="text-2xl font-black mb-1">Puzzle Complete!</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Room {roomId} · Puzzle {puzzleId}/100
        </p>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-6">
          {[1, 2, 3].map((s) => (
            <motion.div
              key={s}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2 + s * 0.15, type: 'spring' }}
            >
              <svg
                className={`w-8 h-8 ${s <= stars ? 'text-amber-400' : 'text-border'}`}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="p-3 rounded-xl bg-muted/50">
            <Clock className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
            <div className="text-lg font-bold font-mono">{formatTime(time)}</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Time</div>
          </div>
          <div className="p-3 rounded-xl bg-muted/50">
            <AlertTriangle className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
            <div className="text-lg font-bold font-mono">{mistakes}</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Mistakes</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="outline" onClick={onReplay} className="flex-1 gap-2">
            <RotateCcw className="w-4 h-4" />
            Replay
          </Button>
          <Button onClick={onNext} className="flex-1 gap-2 bg-primary hover:bg-primary/90">
            Next
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}