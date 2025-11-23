import { useState, useEffect, useCallback } from 'react';
import { calculateLifeStats } from '../utils/time';

export const useTicker = (dob: string | null) => {
  const [stats, setStats] = useState({ weeksLived: 0, secondsRemaining: 0 });

  const tick = useCallback(() => {
    if (!dob) return;
    const { weeksLived, secondsRemaining } = calculateLifeStats(dob);
    setStats({ weeksLived, secondsRemaining });
  }, [dob]);

  useEffect(() => {
    if (!dob) return;
    
    // Initial call
    tick();

    // High frequency interval for visual urgency
    const intervalId = setInterval(tick, 100); 

    return () => clearInterval(intervalId);
  }, [dob, tick]);

  return stats;
};