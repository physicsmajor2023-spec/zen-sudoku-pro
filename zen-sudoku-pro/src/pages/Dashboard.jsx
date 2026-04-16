import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Trophy, Clock, Target, Flame, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: progressData, isLoading } = useQuery({
    queryKey: ['dashProgress', user?.email],
    queryFn: () => base44.entities.UserProgress.filter({ user_email: user.email, completed: true }),
    enabled: !!user?.email,
    initialData: [],
  });

  const totalCompleted = progressData.length;
  const totalLevels = 100000; // 1000 rooms × 100 puzzles
  const overallPercent = Math.round((totalCompleted / totalLevels) * 100);

  // Room progress
  const roomProgress = {};
  let totalTime = 0;
  progressData.forEach((p) => {
    if (!roomProgress[p.room_id]) roomProgress[p.room_id] = { count: 0, bestTime: Infinity };
    roomProgress[p.room_id].count++;
    if (p.best_time) {
      totalTime += p.best_time;
      roomProgress[p.room_id].bestTime = Math.min(roomProgress[p.room_id].bestTime, p.best_time);
    }
  });

  const activeRooms = Object.keys(roomProgress).length;
  const completedRooms = Object.values(roomProgress).filter((r) => r.count >= 100).length;

  const formatTime = (seconds) => {
    if (!seconds || seconds === Infinity) return '--:--';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  const stats = [
    { label: 'Levels Completed', value: totalCompleted, icon: Trophy, color: 'text-amber-500' },
    { label: 'Rooms Started', value: activeRooms, icon: Target, color: 'text-primary' },
    { label: 'Rooms Mastered', value: completedRooms, icon: Flame, color: 'text-orange-500' },
    { label: 'Total Time', value: formatTime(totalTime), icon: Clock, color: 'text-emerald-500' },
  ];

  // Get recent rooms sorted by progress
  const recentRooms = Object.entries(roomProgress)
    .sort(([, a], [, b]) => b.count - a.count)
    .slice(0, 6);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight mb-1">Your Progress</h1>
        <p className="text-muted-foreground text-sm">Track your Sudoku journey across all rooms</p>
      </div>

      {/* Overall Progress */}
      <Card className="mb-8 border-border/50 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">Overall Progress</span>
            <span className="text-2xl font-black">{overallPercent}%</span>
          </div>
          <Progress value={overallPercent} className="h-3" />
          <p className="text-xs text-muted-foreground mt-2">
            {totalCompleted} of {totalLevels.toLocaleString()} levels completed
          </p>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-border/50">
              <CardContent className="p-4">
                <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
                <div className="text-2xl font-bold font-mono">{stat.value}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{stat.label}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Rooms */}
      {recentRooms.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-4">Active Rooms</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {recentRooms.map(([rid, data]) => (
              <Link key={rid} to={`/room/${rid}`}>
                <Card className="border-border/50 hover:border-primary/30 hover:shadow-md transition-all group">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold">Room {rid}</span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <Progress value={(data.count / 100) * 100} className="h-1.5 mb-2" />
                    <span className="text-xs text-muted-foreground">{data.count}/100 puzzles</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      {totalCompleted === 0 && !isLoading && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🧩</div>
          <h3 className="text-xl font-bold mb-2">No progress yet</h3>
          <p className="text-muted-foreground text-sm mb-6">Start solving puzzles to see your stats here</p>
          <Link to="/">
            <Button className="gap-2">
              Start Playing <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}