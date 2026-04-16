import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

export default function ConfettiCelebration({ onDone }) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#6366f1', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444'],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#6366f1', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444'],
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      } else {
        onDone?.();
      }
    };
    frame();
  }, []);

  return null;
}