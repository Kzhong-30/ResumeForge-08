import { useState, useCallback } from 'react';

interface UseUndoRedoOptions<T> {
  maxHistory?: number;
}

interface UseUndoRedoReturn<T> {
  state: T;
  setState: (newState: T | ((prev: T) => T)) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  reset: (initialState: T) => void;
}

export function useUndoRedo<T>(
  initialState: T,
  options: UseUndoRedoOptions<T> = {}
): UseUndoRedoReturn<T> {
  const { maxHistory = 100 } = options;
  
  const [history, setHistory] = useState<T[]>([initialState]);
  const [index, setIndex] = useState(0);

  const state = history[index];

  const setState = useCallback(
    (newState: T | ((prev: T) => T)) => {
      setHistory((prevHistory) => {
        const currentState = prevHistory[index];
        const nextState =
          typeof newState === 'function'
            ? (newState as (prev: T) => T)(currentState)
            : newState;

        if (JSON.stringify(nextState) === JSON.stringify(currentState)) {
          return prevHistory;
        }

        const newHistory = [...prevHistory.slice(0, index + 1), nextState];
        if (newHistory.length > maxHistory + 1) {
          newHistory.shift();
          return newHistory;
        }
        setIndex(newHistory.length - 1);
        return newHistory;
      });
    },
    [index, maxHistory]
  );

  const undo = useCallback(() => {
    setIndex((prevIndex) => Math.max(0, prevIndex - 1));
  }, []);

  const redo = useCallback(() => {
    setIndex((prevIndex) => Math.min(history.length - 1, prevIndex + 1));
  }, [history.length]);

  const reset = useCallback((initialState: T) => {
    setHistory([initialState]);
    setIndex(0);
  }, []);

  return {
    state,
    setState,
    undo,
    redo,
    canUndo: index > 0,
    canRedo: index < history.length - 1,
    reset,
  };
}
