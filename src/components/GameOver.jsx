import React, { useEffect } from 'react';
import '../styles/components.css';
import { soundManager } from '../utils/sounds';

function GameOver({ team1Name, team2Name, team1Score, team2Score, onPlayAgain }) {
  const winner = team1Score > team2Score ? 1 : team2Score > team1Score ? 2 : null;
  const isTie = team1Score === team2Score;

  useEffect(() => {
    soundManager.playGameOver();
  }, []);

  return (
    <div className="game-over">
      <div className="board-container">
        <div className="game-over-content">
          {isTie ? (
            <div className="winner-announcement">
              <h1>IT'S A TIE!</h1>
            </div>
          ) : (
            <div className="winner-announcement">
              <h1>🏆 WINNER: {winner === 1 ? team1Name : team2Name} 🏆</h1>
            </div>
          )}
          
          <div className="final-scores">
            <div className="final-score">
              <div className="team-name">{team1Name}</div>
              <div className="team-points">{team1Score}</div>
            </div>
            <div className="final-score">
              <div className="team-name">{team2Name}</div>
              <div className="team-points">{team2Score}</div>
            </div>
          </div>

          <button onClick={onPlayAgain} className="control-btn start-game-btn">
            PLAY AGAIN
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameOver;
