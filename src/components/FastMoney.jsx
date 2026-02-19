import React, { useState, useEffect } from 'react';
import '../styles/components.css';
import { gameData } from '../data/gameData';
import { soundManager } from '../utils/sounds';

function FastMoney({ team1Name, team2Name, team1Score, team2Score, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState(['', '', '', '', '']);
  const [scores, setScores] = useState([0, 0, 0, 0, 0]);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [winningTeam, setWinningTeam] = useState(null);

  const questions = gameData.fastMoney.questions;
  const playingTeam = team1Score >= team2Score ? 1 : 2;
  const teamName = playingTeam === 1 ? team1Name : team2Name;

  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 11) {
            soundManager.playTimerWarning();
          }
          return time - 1;
        });
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      calculateScores();
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const startTimer = () => {
    setIsRunning(true);
  };

  const handleAnswerChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const calculateScores = () => {
    const newScores = answers.map((answer, index) => {
      if (!answer.trim()) return 0;
      const questionData = questions[index];
      const matchedAnswer = questionData.answers.find(
        a => a.text.toLowerCase() === answer.toLowerCase().trim()
      );
      return matchedAnswer ? matchedAnswer.points : 0;
    });
    setScores(newScores);
    const total = newScores.reduce((sum, score) => sum + score, 0);
    setTotalScore(total);
    setIsComplete(true);
    
    // Determine winner
    const team1Final = playingTeam === 1 ? team1Score + total : team1Score;
    const team2Final = playingTeam === 2 ? team2Score + total : team2Score;
    setWinningTeam(team1Final > team2Final ? 1 : team2Final > team1Final ? 2 : null);
  };

  const handleSubmit = () => {
    setIsRunning(false);
    calculateScores();
  };

  const handleFinish = () => {
    onComplete(totalScore, playingTeam, winningTeam);
  };

  if (!isRunning && !isComplete && timeLeft === 60) {
    return (
      <div className="fast-money">
        <div className="fast-money-intro">
          <h1>⚡ FAST MONEY ⚡</h1>
          <h2>{teamName} WILL PLAY FAST MONEY</h2>
          <p>YOU HAVE 60 SECONDS TO ANSWER 5 QUESTIONS</p>
          <button onClick={startTimer} className="control-btn start-fast-money-btn">
            START TIMER
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fast-money">
      <div className="fast-money-header">
        <h1>⚡ FAST MONEY ⚡</h1>
        <div className="timer-display">
          <div className={`timer ${timeLeft <= 10 ? 'warning' : ''}`}>
            {timeLeft}
          </div>
          <div className="timer-label">SECONDS</div>
        </div>
      </div>

      {!isComplete ? (
        <div className="fast-money-questions">
          {questions.map((q, index) => (
            <div key={index} className={`fast-money-question ${index === currentQuestion ? 'active' : ''} ${scores[index] > 0 ? 'completed' : ''}`}>
              <div className="question-number">QUESTION {index + 1}</div>
              <div className="question-text">{q.question}</div>
              <div className="fast-money-answer-buttons">
                {q.answers.map((answer, ansIndex) => (
                  <button
                    key={ansIndex}
                    onClick={() => {
                      if (isRunning && !scores[index]) {
                        handleAnswerChange(index, answer.text);
                        const newScores = [...scores];
                        newScores[index] = answer.points;
                        setScores(newScores);
                        setTotalScore(newScores.reduce((sum, s) => sum + s, 0));
                        if (index < questions.length - 1) {
                          setCurrentQuestion(index + 1);
                        }
                      }
                    }}
                    className={`fast-money-answer-btn ${scores[index] === answer.points ? 'selected' : ''}`}
                    disabled={!isRunning || scores[index] > 0}
                  >
                    {answer.text} ({answer.points} pts)
                  </button>
                ))}
                <button
                  onClick={() => {
                    if (isRunning && !scores[index]) {
                      handleAnswerChange(index, '');
                      const newScores = [...scores];
                      newScores[index] = 0;
                      setScores(newScores);
                      if (index < questions.length - 1) {
                        setCurrentQuestion(index + 1);
                      }
                    }
                  }}
                  className="fast-money-answer-btn no-match"
                  disabled={!isRunning || scores[index] > 0}
                >
                  NO MATCH (0)
                </button>
              </div>
              {scores[index] > 0 && (
                <div className="answer-score">+{scores[index]} POINTS</div>
              )}
            </div>
          ))}
          <div className="fast-money-controls">
            {isRunning && (
              <button onClick={handleSubmit} className="control-btn submit-fast-money-btn">
                Submit Answers
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="fast-money-results">
          <h2>Fast Money Results</h2>
          <div className="results-summary">
            {questions.map((q, index) => (
              <div key={index} className="result-item">
                <div className="result-question">{q.question}</div>
                <div className="result-answer">
                  Answer: {answers[index] || '(no answer)'}
                </div>
                <div className={`result-points ${scores[index] > 0 ? 'correct' : 'incorrect'}`}>
                  {scores[index] > 0 ? `+${scores[index]} points` : '0 points'}
                </div>
              </div>
            ))}
            <div className="total-fast-money-score">
              Total Fast Money Score: {totalScore} points
            </div>
            <div className="final-scores">
              <div className="final-score">
                {team1Name}: {playingTeam === 1 ? team1Score + totalScore : team1Score}
              </div>
              <div className="final-score">
                {team2Name}: {playingTeam === 2 ? team2Score + totalScore : team2Score}
              </div>
            </div>
            {winningTeam && (
              <div className="winner-announcement">
                <h1>🏆 Winner: {winningTeam === 1 ? team1Name : team2Name} 🏆</h1>
              </div>
            )}
            <button onClick={handleFinish} className="control-btn finish-game-btn">
              Finish Game
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default FastMoney;
