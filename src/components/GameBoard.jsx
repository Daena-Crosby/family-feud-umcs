import React from 'react';
import QuestionDisplay from './QuestionDisplay';
import AnswerBoard from './AnswerBoard';
import ScoreBoard from './ScoreBoard';
import RoundIndicator from './RoundIndicator';
import { soundManager } from '../utils/sounds';
import { gameData } from '../data/gameData';
import '../styles/components.css';

function GameBoard({
  currentRound,
  question,
  answers,
  revealedAnswers,
  onRevealAnswer,
  strikes,
  team1Name,
  team2Name,
  team1Score,
  team2Score,
  team1RoundScore,
  team2RoundScore,
  currentTeam,
  onNextRound,
  onAddStrike,
  onSwitchTeam,
  onStartFastMoney
}) {
  const allRevealed = revealedAnswers.every(revealed => revealed);
  const canProceed = allRevealed || strikes >= 3;

  return (
    <div className="game-board">
      <RoundIndicator currentRound={currentRound} totalRounds={gameData.rounds.length} />
      <ScoreBoard
        team1Name={team1Name}
        team2Name={team2Name}
        team1Score={team1Score}
        team2Score={team2Score}
        team1RoundScore={team1RoundScore}
        team2RoundScore={team2RoundScore}
        currentTeam={currentTeam}
        strikes={strikes}
      />
      <QuestionDisplay question={question} />
      <AnswerBoard
        answers={answers}
        revealedAnswers={revealedAnswers}
        onRevealAnswer={onRevealAnswer}
        strikes={strikes}
      />
      <div className="host-controls">
        <button onClick={() => { soundManager.playStrike(); onAddStrike(); }} className="control-btn strike-btn">
          Strike
        </button>
        <button onClick={onSwitchTeam} className="control-btn switch-team-btn">
          Switch Team
        </button>
        <button className="control-btn award-points-btn" disabled>
          Award Points
        </button>
        {canProceed && currentRound < gameData.rounds.length && (
          <button onClick={onNextRound} className="control-btn next-round-btn">
            Next Round
          </button>
        )}
        {currentRound === gameData.rounds.length && canProceed && (
          <button onClick={onStartFastMoney} className="control-btn fast-money-btn">
            Start Fast Money
          </button>
        )}
      </div>
    </div>
  );
}

export default GameBoard;
