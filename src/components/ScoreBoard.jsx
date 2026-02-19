import React from 'react';
import '../styles/components.css';

function ScoreBoard({ team1Name, team2Name, team1Score, team2Score, team1RoundScore, team2RoundScore, currentTeam, strikes }) {
  return (
    <div className="score-bar">
      <div className="score-board">
        <div className={`team-score team1 ${currentTeam === 1 ? 'active' : ''}`}>
          <div className="team-name">{team1Name}</div>
          <div className="team-points">{team1Score}</div>
          {team1RoundScore > 0 && (
            <div className="round-score-indicator">+{team1RoundScore} THIS ROUND</div>
          )}
        </div>
        <div className={`team-score team2 ${currentTeam === 2 ? 'active' : ''}`}>
          <div className="team-name">{team2Name}</div>
          <div className="team-points">{team2Score}</div>
          {team2RoundScore > 0 && (
            <div className="round-score-indicator">+{team2RoundScore} THIS ROUND</div>
          )}
        </div>
      </div>
      <div className="strikes-bar">
        <div className="strikes-label">STRIKES</div>
        <div className="strikes-icons">
          {[1, 2, 3].map((num) => (
            <div key={num} className={strikes >= num ? 'strike-box active' : 'strike-box'}></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ScoreBoard;
