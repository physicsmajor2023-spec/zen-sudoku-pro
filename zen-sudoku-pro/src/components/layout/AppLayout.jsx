import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Grid3X3, Home, BarChart3, Settings, Volume2, VolumeX, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import soundManager from '@/lib/soundManager';
import { base44 } from '@/api/base44Client';

export default function AppLayout() {
  const location = useLocation();
  const [muted, setMuted] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const toggleMute = () => {
    const newMuted = !muted;
    setMuted(newMuted);
    soundManager.setMuted(newMuted);
  };

  const isSubscriber = user?.subscription_status === 'active';

  const navItems = [
    { path: '/', icon: Home, label: 'Rooms' },
    { path: '/dashboard', icon: BarChart3, label: 'Progress' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar – Glassmorphism */}
      <header className="sticky top-0 z-50 glass border-b border-white/20 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
              <Grid3X3 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight font-inter">
              <span className="gradient-text">Sudoku</span>
              <span className="text-foreground">Pro</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden sm:flex items-center gap-1">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <button
                    className={`
                      flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                      ${active
                        ? 'bg-gradient-to-r from-primary/15 to-accent/15 text-primary shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5'}
                    `}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Mute toggle */}
            <button
              onClick={toggleMute}
              className="w-9 h-9 flex items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-all duration-200"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {!isSubscriber && (
              <Link to="/subscribe">
                <button className="
                  flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white
                  bg-gradient-to-r from-primary to-accent
                  shadow-lg shadow-primary/30
                  hover:scale-[1.02] hover:shadow-primary/50
                  transition-all duration-200
                ">
                  <Crown className="w-4 h-4" />
                  <span className="hidden sm:inline">Upgrade</span>
                </button>
              </Link>
            )}

            {isSubscriber && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-accent text-xs font-bold tracking-wide">
                <Crown className="w-3.5 h-3.5" />
                PRO
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Nav – Glassmorphism */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/20 dark:border-white/5">
        <div className="flex items-center justify-around h-16 px-4">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className="flex flex-col items-center gap-1 py-1 px-4">
                <item.icon className={`w-5 h-5 transition-colors ${active ? 'text-primary' : 'text-muted-foreground'}`} />
                <span className={`text-[10px] font-semibold transition-colors ${active ? 'text-primary' : 'text-muted-foreground'}`}>
                  {item.label}
                </span>
                {active && <div className="absolute bottom-2 w-1 h-1 rounded-full bg-primary" />}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Page Content */}
      <main className="pb-20 sm:pb-0">
        <Outlet />
      </main>
    </div>
  );
}