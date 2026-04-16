// Sudoku puzzle generator and solver

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function isValid(board, row, col, num) {
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num) return false;
    if (board[i][col] === num) return false;
  }
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (board[r][c] === num) return false;
    }
  }
  return true;
}

function solve(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        for (const num of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
          if (isValid(board, r, c, num)) {
            board[r][c] = num;
            if (solve(board)) return true;
            board[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function countSolutions(board, limit = 2) {
  let count = 0;
  function helper(b) {
    if (count >= limit) return;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (b[r][c] === 0) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(b, r, c, num)) {
              b[r][c] = num;
              helper(b);
              b[r][c] = 0;
            }
          }
          return;
        }
      }
    }
    count++;
  }
  helper(board);
  return count;
}

function getDifficulty(roomId) {
  // Rooms 1-250: Easy, 251-500: Medium, 501-750: Hard, 751-1000: Expert
  if (roomId <= 250) return { min: 36, max: 45, label: 'Easy' };
  if (roomId <= 500) return { min: 28, max: 35, label: 'Medium' };
  if (roomId <= 750) return { min: 22, max: 27, label: 'Hard' };
  return { min: 17, max: 21, label: 'Expert' };
}

function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generatePuzzle(roomId, puzzleId = 1) {
  const seed = roomId * 1000 + puzzleId;
  const rng = seededRandom(seed);

  // Generate a complete valid board
  const solution = Array.from({ length: 9 }, () => Array(9).fill(0));
  
  // Fill using seeded shuffle
  function seededShuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function solveSeed(board) {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0) {
          for (const num of seededShuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
            if (isValid(board, r, c, num)) {
              board[r][c] = num;
              if (solveSeed(board)) return true;
              board[r][c] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  solveSeed(solution);

  const { min, max, label } = getDifficulty(roomId);
  const givens = min + Math.floor(rng() * (max - min + 1));
  const cellsToRemove = 81 - givens;

  const puzzle = solution.map(r => [...r]);
  const positions = seededShuffle(
    Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9), i % 9])
  );

  let removed = 0;
  for (const [r, c] of positions) {
    if (removed >= cellsToRemove) break;
    const backup = puzzle[r][c];
    puzzle[r][c] = 0;

    const testBoard = puzzle.map(row => [...row]);
    if (countSolutions(testBoard) === 1) {
      removed++;
    } else {
      puzzle[r][c] = backup;
    }
  }

  return {
    puzzle,
    solution,
    difficulty: label,
    givens: 81 - removed
  };
}

export function checkBoard(board, solution) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] !== solution[r][c]) return false;
    }
  }
  return true;
}

export function getConflicts(board, row, col, num) {
  const conflicts = [];
  if (num === 0) return conflicts;
  
  for (let i = 0; i < 9; i++) {
    if (i !== col && board[row][i] === num) conflicts.push([row, i]);
    if (i !== row && board[i][col] === num) conflicts.push([i, col]);
  }
  
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (r !== row && c !== col && board[r][c] === num) {
        if (!conflicts.some(([cr, cc]) => cr === r && cc === c)) {
          conflicts.push([r, c]);
        }
      }
    }
  }
  return conflicts;
}

export { getDifficulty };