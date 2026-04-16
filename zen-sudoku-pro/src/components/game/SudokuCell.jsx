import React from 'react';

export default function SudokuCell({
  value,
  isGiven,
  isSelected,
  isSameSection,
  isSameRow,
  isSameCol,
  isSameValue,
  isConflict,
  row,
  col,
  onClick
}) {
  const isRightSection = col % 3 === 2 && col !== 8;
  const isBottomSection = row % 3 === 2 && row !== 8;
  const isLeftEdge = col === 0;
  const isTopEdge = row === 0;

  // Background color
  let bgColor = 'transparent';
  if (isSelected)             bgColor = 'rgba(59,130,246,0.22)';
  else if (isConflict)        bgColor = 'rgba(254,226,226,0.85)';
  else if (isSameValue && value) bgColor = 'rgba(59,130,246,0.10)';
  else if (isSameSection)     bgColor = 'rgba(59,130,246,0.06)';
  else if (isSameRow || isSameCol) bgColor = 'rgba(59,130,246,0.03)';

  // Text colour
  let color = '#3B82F6';
  let fontWeight = 600;
  if (isConflict && !isGiven) { color = '#EF4444'; fontWeight = 700; }
  else if (isGiven)            { color = 'currentColor'; fontWeight = 800; }

  const sectionColor = 'rgba(99,102,241,0.6)';
  const cellColor = 'rgba(209,213,219,0.45)';

  const borderRight   = isRightSection ? `3px solid ${sectionColor}` : col === 8 ? 'none' : `1px solid ${cellColor}`;
  const borderBottom  = isBottomSection ? `3px solid ${sectionColor}` : row === 8 ? 'none' : `1px solid ${cellColor}`;
  const borderLeft    = isLeftEdge  ? `1px solid ${cellColor}` : 'none';
  const borderTop     = isTopEdge   ? `1px solid ${cellColor}` : 'none';

  const boxShadow = isSelected
    ? '0 0 0 2px #3B82F6, 0 0 10px 3px rgba(59,130,246,0.28)'
    : undefined;

  const roundedClass =
    row === 0 && col === 0 ? 'rounded-tl-xl' :
    row === 0 && col === 8 ? 'rounded-tr-xl' :
    row === 8 && col === 0 ? 'rounded-bl-xl' :
    row === 8 && col === 8 ? 'rounded-br-xl' : '';

  return (
    <button
      onClick={onClick}
      className={`relative w-full aspect-square flex items-center justify-center transition-all duration-150 focus:outline-none active:scale-95 ${roundedClass}`}
      style={{ backgroundColor: bgColor, borderRight, borderBottom, borderLeft, borderTop, boxShadow, zIndex: isSelected ? 10 : undefined }}
    >
      <span
        className="select-none font-mono text-base sm:text-lg md:text-[18px] leading-none"
        style={{ color, fontWeight }}
      >
        {value || ''}
      </span>
    </button>
  );
}