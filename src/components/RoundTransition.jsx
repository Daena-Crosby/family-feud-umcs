import React, { useEffect, useState } from 'react';
import '../styles/components.css';
import { soundManager } from '../utils/sounds';

function RoundTransition({ currentRound, totalRounds, onContinue }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    soundManager.playRoundTransition();
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(() => onContinue(), 500);
    }, 3000);
    return () => clearTimeout(timer);
  }, [onContinue]);

  if (!show) return null;

  return (
    <div className="round-transition">
      <div className="round-transition-content">
        <div className="round-transition-title">ROUND {currentRound}</div>
        <div className="round-transition-subtitle">OF {totalRounds}</div>
        <div className="round-transition-glow"></div>
      </div>
    </div>
  );
}

export default RoundTransition;
