import React from 'react';
import { ArrowLeft, RotateCcw, Clock, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

export default function GameHeader({
  roomId,
  puzzleId,
  difficulty,
  timer,
  isPaused,
  onReset,
  onTogglePause,
  mistakes
}) {
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const difficultyColor = {
    Easy: 'bg-green-500/10 text-green-600 border-green-500/20',
    Medium: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    Hard: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
    Expert: 'bg-red-500/10 text-red-600 border-red-500/20',
  };

  return (
    <div className="w-full max-w-[min(90vw,420px)] mx-auto mb-4">
      <div className="flex items-center justify-between mb-3">
        <Link to={`/room/${roomId}`}>
          <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground -ml-2">
            <ArrowLeft className="w-4 h-4" />
            Room {roomId}
          </Button>
        </Link>
        <Button variant="ghost" size="icon" onClick={onReset} className="text-muted-foreground h-8 w-8">
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold">Puzzle {puzzleId}/100</h2>
          <Badge variant="outline" className={`text-[10px] font-semibold ${difficultyColor[difficulty] || ''}`}>
            {difficulty}
          </Badge>
        </div>
        <div className="flex items-center gap-3 text-sm">
          {mistakes > 0 && (
            <span className="text-destructive font-medium text-xs">
              {mistakes} mistake{mistakes !== 1 ? 's' : ''}
            </span>
          )}
          <button
            onClick={onTogglePause}
            className="flex items-center gap-1.5 text-muted-foreground font-mono text-sm hover:text-foreground transition-colors"
          >
            {isPaused ? <Pause className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
            {formatTime(timer)}
          </button>
        </div>
      </div>
    </div>
  );
}