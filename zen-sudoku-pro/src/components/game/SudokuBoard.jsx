import React from 'react';
import SudokuCell from './SudokuCell';

export default function SudokuBoard({
  board,
  puzzle,
  selectedCell,
  conflicts,
  onCellClick
}) {
  const [selRow, selCol] = selectedCell || [-1, -1];
  const selSection = selRow >= 0 ? [Math.floor(selRow / 3), Math.floor(selCol / 3)] : [-1, -1];
  const selectedValue = selRow >= 0 ? board[selRow][selCol] : 0;

  return (
    <div className="w-full max-w-[min(90vw,420px)] mx-auto">
      <div className="rounded-2xl overflow-hidden neu-card" style={{ background: 'var(--grid-bg, #F3F4F6)' }}>
        <div className="grid grid-cols-9">
          {board.map((row, r) =>
            row.map((cell, c) => {
              const isGiven = puzzle[r][c] !== 0;
              const isSelected = r === selRow && c === selCol;
              const cellSection = [Math.floor(r / 3), Math.floor(c / 3)];
              const isSameSection = cellSection[0] === selSection[0] && cellSection[1] === selSection[1] && !isSelected;
              const isSameRow = r === selRow && !isSelected;
              const isSameCol = c === selCol && !isSelected;
              const isSameValue = selectedValue && cell === selectedValue && !isSelected;
              const isConflict = conflicts.some(([cr, cc]) => cr === r && cc === c);

              return (
                <SudokuCell
                  key={`${r}-${c}`}
                  value={cell}
                  isGiven={isGiven}
                  isSelected={isSelected}
                  isSameSection={isSameSection}
                  isSameRow={isSameRow}
                  isSameCol={isSameCol}
                  isSameValue={isSameValue}
                  isConflict={isConflict}
                  row={r}
                  col={c}
                  onClick={() => onCellClick(r, c)}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}