'use client';

import { useState } from 'react';

/**
 * Returns a counter that goes up each time `value` changes after the first render (0 until then).
 * Use it as a React key with the `total-pulse` class so the total gets a brief highlight when an
 * input changes it; globals.css turns the animation off under prefers-reduced-motion.
 */
export function usePulseOnChange(value: string): number {
  const [prev, setPrev] = useState(value);
  const [count, setCount] = useState(0);
  if (prev !== value) {
    // Adjusting state while rendering, per the React docs pattern for reacting to a prop change
    setPrev(value);
    setCount((c) => c + 1);
  }
  return count;
}
