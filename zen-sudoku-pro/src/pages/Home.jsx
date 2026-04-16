import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import RoomCard from '@/components/rooms/RoomCard';
import { Search, Grid3X3 } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function Home() {
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const isSubscriber = user?.subscription_status === 'active';

  const { data: progressData } = useQuery({
    queryKey: ['allProgress', user?.email],
    queryFn: () => base44.entities.UserProgress.filter({ user_email: user.email, completed: true }),
    enabled: !!user?.email,
    initialData: [],
  });

  // Calculate completed levels per room
  const roomProgress = {};
  progressData.forEach((p) => {
    if (!roomProgress[p.room_id]) roomProgress[p.room_id] = 0;
    roomProgress[p.room_id]++;
  });

  const rooms = Array.from({ length: 1000 }, (_, i) => i + 1);
  const filteredRooms = search
    ? rooms.filter((r) => r.toString().includes(search))
    : rooms;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-10">
      {/* Hero */}
      <div className="text-center mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-xs font-semibold mb-4">
          <Grid3X3 className="w-3.5 h-3.5" />
          1,000 Rooms · 100 Puzzles Each
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-3">
          🧩 Sudoku for Everyone
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
          Fun for kids, satisfying for adults, perfect for the whole family. Pick a room and start playing!
        </p>
      </div>

      {/* Search */}
      <div className="max-w-sm mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search rooms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-card border-border/50"
          />
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3">
        {filteredRooms.map((roomId, index) => {
          const isLocked = !isSubscriber && roomId > 3;
          return (
            <RoomCard
              key={roomId}
              roomId={roomId}
              progress={roomProgress[roomId] || 0}
              isLocked={isLocked}
              index={index}
            />
          );
        })}
      </div>

      {!isSubscriber && (
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent/5 border border-accent/20 text-sm text-muted-foreground">
            🔒 Upgrade to <span className="font-semibold text-accent">PRO</span> to unlock all 1,000 rooms
          </div>
        </div>
      )}
    </div>
  );
}