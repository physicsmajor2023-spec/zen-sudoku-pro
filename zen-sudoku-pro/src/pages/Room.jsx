import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { getDifficulty } from '@/lib/sudokuEngine';
import { ArrowLeft, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import PuzzleCard from '@/components/rooms/PuzzleCard';

export default function Room() {
  const { roomId: roomIdStr } = useParams();
  const roomId = parseInt(roomIdStr);
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const isSubscriber = user?.subscription_status === 'active';
  const { label: difficulty } = getDifficulty(roomId);

  const { data: progressData } = useQuery({
    queryKey: ['roomProgress', user?.email, roomId],
    queryFn: () => base44.entities.UserProgress.filter({
      user_email: user.email,
      room_id: roomId,
      completed: true
    }),
    enabled: !!user?.email,
    initialData: [],
  });

  const completedPuzzles = new Set(progressData.map((p) => p.level_id));
  const completedCount = completedPuzzles.size;
  const percentage = Math.round((completedCount / 100) * 100);

  const difficultyColor = {
    Easy: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20',
    Medium: 'text-amber-600 bg-amber-500/10 border-amber-500/20',
    Hard: 'text-orange-600 bg-orange-500/10 border-orange-500/20',
    Expert: 'text-red-600 bg-red-500/10 border-red-500/20',
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
      {/* Header */}
      <div className="mb-8">
        <Link to="/">
          <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground -ml-2 mb-4">
            <ArrowLeft className="w-4 h-4" />
            All Rooms
          </Button>
        </Link>

        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight mb-1">Room {roomId}</h1>
            <Badge variant="outline" className={`${difficultyColor[difficulty]} text-xs font-semibold`}>
              {difficulty}
            </Badge>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-semibold">
            <Trophy className="w-4 h-4 text-amber-500" />
            {completedCount}/100
          </div>
        </div>

        <Progress value={percentage} className="h-2" />
        <p className="text-xs text-muted-foreground mt-2">{percentage}% complete</p>
      </div>

      {/* Puzzles Grid */}
      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
        {Array.from({ length: 100 }, (_, i) => i + 1).map((puzzleId, index) => {
          const isCompleted = completedPuzzles.has(puzzleId);
          const isFreeLimit = !isSubscriber && roomId > 1 && puzzleId > 3;
          const isLocked = isFreeLimit;

          return (
            <PuzzleCard
              key={puzzleId}
              roomId={roomId}
              puzzleId={puzzleId}
              isCompleted={isCompleted}
              isLocked={isLocked}
              index={index}
            />
          );
        })}
      </div>

      {!isSubscriber && roomId > 1 && (
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-accent/5 border border-accent/20 text-sm text-muted-foreground">
            🔒 Upgrade to <span className="font-semibold text-accent">PRO</span> to unlock all puzzles
          </div>
        </div>
      )}
    </div>
  );
}