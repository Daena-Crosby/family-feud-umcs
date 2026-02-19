import React from 'react';
import '../styles/components.css';

function RoundIndicator({ currentRound, totalRounds }) {
  return (
    <div className="round-indicator">
      <div className="round-label">Round {currentRound} of {totalRounds}</div>
    </div>
  );
}

export default RoundIndicator;
