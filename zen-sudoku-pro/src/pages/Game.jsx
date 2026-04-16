import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { generatePuzzle, checkBoard, getConflicts } from '@/lib/sudokuEngine';
import soundManager from '@/lib/soundManager';
import SudokuBoard from '@/components/game/SudokuBoard';
import NumberPad from '@/components/game/NumberPad';
import GameHeader from '@/components/game/GameHeader';
import GameCompleteModal from '@/components/game/GameCompleteModal';

export default function Game() {
  const { roomId: rStr, puzzleId: pStr } = useParams();
  const roomId = parseInt(rStr);
  const puzzleId = parseInt(pStr) || 1;
  const navigate = useNavigate();

  const puzzleData = useRef(null);
  const [board, setBoard] = useState(null);
  const [selectedCell, setSelectedCell] = useState(null);
  const [conflicts, setConflicts] = useState([]);
  const [timer, setTimer] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = generatePuzzle(roomId, puzzleId);
    puzzleData.current = data;
    setBoard(data.puzzle.map((r) => [...r]));
    setSelectedCell(null);
    setConflicts([]);
    setTimer(0);
    setMistakes(0);
    setIsComplete(false);
    setIsPaused(false);
  }, [roomId, puzzleId]);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  useEffect(() => {
    if (isPaused || isComplete) return;
    const interval = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [isPaused, isComplete]);

  useEffect(() => {
    const handleKey = (e) => {
      if (!selectedCell || isComplete) return;
      const num = parseInt(e.key);
      if (num >= 1 && num <= 9) handleNumber(num);
      if (e.key === 'Backspace' || e.key === 'Delete') handleErase();
      if (e.key === 'ArrowUp' && selectedCell[0] > 0) setSelectedCell([selectedCell[0] - 1, selectedCell[1]]);
      if (e.key === 'ArrowDown' && selectedCell[0] < 8) setSelectedCell([selectedCell[0] + 1, selectedCell[1]]);
      if (e.key === 'ArrowLeft' && selectedCell[1] > 0) setSelectedCell([selectedCell[0], selectedCell[1] - 1]);
      if (e.key === 'ArrowRight' && selectedCell[1] < 8) setSelectedCell([selectedCell[0], selectedCell[1] + 1]);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedCell, board, isComplete]);

  const handleCellClick = useCallback((row, col) => {
    soundManager.playClick();
    setSelectedCell([row, col]);
    if (board) {
      const cellConflicts = getConflicts(board, row, col, board[row][col]);
      setConflicts(cellConflicts);
    }
  }, [board]);

  const handleNumber = useCallback((num) => {
    if (!selectedCell || !board || !puzzleData.current) return;
    const [r, c] = selectedCell;
    if (puzzleData.current.puzzle[r][c] !== 0) return;

    const newBoard = board.map((row) => [...row]);
    newBoard[r][c] = num;

    if (puzzleData.current.solution[r][c] !== num) {
      soundManager.playError();
      setMistakes((m) => m + 1);
      const cellConflicts = getConflicts(newBoard, r, c, num);
      setConflicts([[r, c], ...cellConflicts]);
    } else {
      soundManager.playNumber();
      setConflicts([]);
    }

    setBoard(newBoard);

    if (checkBoard(newBoard, puzzleData.current.solution)) {
      soundManager.playSuccess();
      setIsComplete(true);
      saveProgress();
    }
  }, [selectedCell, board]);

  const handleErase = useCallback(() => {
    if (!selectedCell || !board || !puzzleData.current) return;
    const [r, c] = selectedCell;
    if (puzzleData.current.puzzle[r][c] !== 0) return;
    const newBoard = board.map((row) => [...row]);
    newBoard[r][c] = 0;
    setBoard(newBoard);
    setConflicts([]);
    soundManager.playClick();
  }, [selectedCell, board]);

  const handleReset = () => {
    if (!puzzleData.current) return;
    setBoard(puzzleData.current.puzzle.map((r) => [...r]));
    setSelectedCell(null);
    setConflicts([]);
    setTimer(0);
    setMistakes(0);
  };

  const saveProgress = async () => {
    if (!user?.email) return;
    const existing = await base44.entities.UserProgress.filter({
      user_email: user.email,
      room_id: roomId,
      level_id: puzzleId,
    });
    if (existing.length > 0) {
      const record = existing[0];
      const update = { completed: true };
      if (!record.best_time || timer < record.best_time) update.best_time = timer;
      await base44.entities.UserProgress.update(record.id, update);
    } else {
      await base44.entities.UserProgress.create({
        user_email: user.email,
        room_id: roomId,
        level_id: puzzleId,
        completed: true,
        best_time: timer,
      });
    }
  };

  const handleNext = () => {
    if (puzzleId < 100) {
      navigate(`/game/${roomId}/${puzzleId + 1}`);
    } else {
      navigate(`/room/${roomId}`);
    }
  };

  const numberCounts = {};
  if (board) {
    board.forEach((row) =>
      row.forEach((cell) => {
        if (cell) numberCounts[cell] = (numberCounts[cell] || 0) + 1;
      })
    );
  }

  if (!board) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-4 sm:py-8">
      <GameHeader
        roomId={roomId}
        puzzleId={puzzleId}
        difficulty={puzzleData.current?.difficulty}
        timer={timer}
        isPaused={isPaused}
        onReset={handleReset}
        onTogglePause={() => setIsPaused(!isPaused)}
        mistakes={mistakes}
      />

      <SudokuBoard
        board={board}
        puzzle={puzzleData.current.puzzle}
        selectedCell={selectedCell}
        conflicts={conflicts}
        onCellClick={handleCellClick}
      />

      <NumberPad
        onNumber={handleNumber}
        onErase={handleErase}
        numberCounts={numberCounts}
      />

      {isComplete && (
        <GameCompleteModal
          roomId={roomId}
          puzzleId={puzzleId}
          time={timer}
          mistakes={mistakes}
          onNext={handleNext}
          onReplay={handleReset}
        />
      )}
    </div>
  );
}