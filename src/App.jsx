import React, { useState } from 'react';
import GameBoard from './components/GameBoard';
import FastMoney from './components/FastMoney';
import GameOver from './components/GameOver';
import RoundTransition from './components/RoundTransition';
import { gameData } from './data/gameData';
import './styles/App.css';

function App() {
  const [currentRound, setCurrentRound] = useState(1);
  const [team1Name, setTeam1Name] = useState('Team 1');
  const [team2Name, setTeam2Name] = useState('Team 2');
  const [team1Score, setTeam1Score] = useState(0);
  const [team2Score, setTeam2Score] = useState(0);
  const [currentTeam, setCurrentTeam] = useState(1);
  const [revealedAnswers, setRevealedAnswers] = useState(
    Array(gameData.rounds[0].answers.length).fill(false)
  );
  const [strikes, setStrikes] = useState(0);
  const [gameMode, setGameMode] = useState('setup'); // 'setup', 'game', 'transition', 'fastMoney', 'gameOver'
  const [roundScores, setRoundScores] = useState({ team1: 0, team2: 0 });
  const [showTransition, setShowTransition] = useState(false);

  const currentRoundData = gameData.rounds[currentRound - 1];

  const handleRevealAnswer = (index) => {
    const newRevealed = [...revealedAnswers];
    newRevealed[index] = true;
    setRevealedAnswers(newRevealed);
    
    // Update round score for current team
    const points = currentRoundData.answers[index].points;
    if (currentTeam === 1) {
      setRoundScores(prev => ({ ...prev, team1: prev.team1 + points }));
    } else {
      setRoundScores(prev => ({ ...prev, team2: prev.team2 + points }));
    }
  };

  const handleAddStrike = () => {
    if (strikes < 3) {
      setStrikes(strikes + 1);
    }
  };


  const handleSwitchTeam = () => {
    setCurrentTeam(currentTeam === 1 ? 2 : 1);
    setStrikes(0);
  };

  const handleNextRound = () => {
    // Add round scores to total scores
    setTeam1Score(team1Score + roundScores.team1);
    setTeam2Score(team2Score + roundScores.team2);
    
    // Reset for next round
    if (currentRound < gameData.rounds.length) {
      setShowTransition(true);
      setGameMode('transition');
    }
  };

  const handleTransitionComplete = () => {
    setCurrentRound(currentRound + 1);
    setRevealedAnswers(Array(gameData.rounds[currentRound].answers.length).fill(false));
    setStrikes(0);
    setRoundScores({ team1: 0, team2: 0 });
    setShowTransition(false);
    setGameMode('game');
  };

  const handleStartFastMoney = () => {
    // Add final round scores
    setTeam1Score(team1Score + roundScores.team1);
    setTeam2Score(team2Score + roundScores.team2);
    setGameMode('fastMoney');
  };

  const handleFastMoneyComplete = (fastMoneyScore, playingTeam, winningTeam) => {
    if (playingTeam === 1) {
      setTeam1Score(team1Score + fastMoneyScore);
    } else {
      setTeam2Score(team2Score + fastMoneyScore);
    }
    setGameMode('gameOver');
  };

  const handleResetGame = () => {
    setCurrentRound(1);
    setTeam1Score(0);
    setTeam2Score(0);
    setCurrentTeam(1);
    setRevealedAnswers(Array(gameData.rounds[0].answers.length).fill(false));
    setStrikes(0);
    setGameMode('setup');
    setRoundScores({ team1: 0, team2: 0 });
    setShowTransition(false);
  };

  if (gameMode === 'setup') {
    return (
      <div className="app setup-screen">
        <h1>FAMILY FEUD</h1>
        <div className="subtitle">COMPUTING SOCIETY EDITION</div>
        <div className="board-container">
          <div className="setup-form">
            <div className="setup-input">
              <label className="team1-label">TEAM 1 NAME</label>
              <input
                type="text"
                value={team1Name}
                onChange={(e) => setTeam1Name(e.target.value)}
                placeholder="TEAM 1"
              />
            </div>
            <div className="setup-input">
              <label className="team2-label">TEAM 2 NAME</label>
              <input
                type="text"
                value={team2Name}
                onChange={(e) => setTeam2Name(e.target.value)}
                placeholder="TEAM 2"
              />
            </div>
            <button onClick={() => setGameMode('game')} className="control-btn start-game-btn">
              START GAME
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameMode === 'transition') {
    return (
      <RoundTransition
        currentRound={currentRound + 1}
        totalRounds={gameData.rounds.length}
        onContinue={handleTransitionComplete}
      />
    );
  }

  if (gameMode === 'gameOver') {
    return (
      <div className="app">
        <GameOver
          team1Name={team1Name}
          team2Name={team2Name}
          team1Score={team1Score}
          team2Score={team2Score}
          onPlayAgain={handleResetGame}
        />
      </div>
    );
  }

  if (gameMode === 'fastMoney') {
    return (
      <div className="app">
        <FastMoney
          team1Name={team1Name}
          team2Name={team2Name}
          team1Score={team1Score}
          team2Score={team2Score}
          onComplete={handleFastMoneyComplete}
        />
      </div>
    );
  }

  return (
    <div className="app">
      <GameBoard
        currentRound={currentRound}
        question={currentRoundData.question}
        answers={currentRoundData.answers}
        revealedAnswers={revealedAnswers}
        onRevealAnswer={handleRevealAnswer}
        strikes={strikes}
        team1Name={team1Name}
        team2Name={team2Name}
        team1Score={team1Score}
        team2Score={team2Score}
        team1RoundScore={roundScores.team1}
        team2RoundScore={roundScores.team2}
        currentTeam={currentTeam}
        onNextRound={handleNextRound}
        onAddStrike={handleAddStrike}
        onSwitchTeam={handleSwitchTeam}
        onStartFastMoney={handleStartFastMoney}
      />
      <button onClick={handleResetGame} className="control-btn reset-game-btn">
        Reset Game
      </button>
    </div>
  );
}

export default App;
