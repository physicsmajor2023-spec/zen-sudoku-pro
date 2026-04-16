import React from 'react';
import { Eraser } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NumberPad({ onNumber, onErase, numberCounts }) {
  return (
    <div className="w-full max-w-[min(90vw,420px)] mx-auto mt-4">
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
          const remaining = 9 - (numberCounts[num] || 0);
          const isComplete = remaining <= 0;
          return (
            <Button
              key={num}
              variant={isComplete ? 'outline' : 'secondary'}
              onClick={() => onNumber(num)}
              disabled={isComplete}
              className={`
                h-12 sm:h-14 text-lg sm:text-xl font-mono font-bold relative
                ${isComplete ? 'opacity-30' : 'hover:bg-primary hover:text-primary-foreground'}
                transition-all active:scale-90
              `}
            >
              {num}
              {!isComplete && (
                <span className="absolute bottom-0.5 right-1.5 text-[9px] text-muted-foreground font-normal">
                  {remaining}
                </span>
              )}
            </Button>
          );
        })}
        <Button
          variant="outline"
          onClick={onErase}
          className="h-12 sm:h-14 text-muted-foreground hover:text-destructive hover:border-destructive/30 transition-all active:scale-90"
        >
          <Eraser className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}