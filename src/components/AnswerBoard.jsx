import React from 'react';
import '../styles/components.css';
import { soundManager } from '../utils/sounds';

function AnswerBoard({ answers, revealedAnswers, onRevealAnswer, strikes }) {
  const handleAnswerClick = (index) => {
    if (!revealedAnswers[index]) {
      soundManager.playAnswerReveal();
      onRevealAnswer(index);
    }
  };

  return (
    <div className="answer-board">
      <div className="answers-grid">
        {answers.map((answer, index) => {
          const isRevealed = revealedAnswers[index];
          return (
            <div
              key={index}
              className={`answer-slot ${isRevealed ? 'revealed' : 'hidden'}`}
              onClick={() => handleAnswerClick(index)}
            >
              <div className="answer-number">{index + 1}</div>
              <div className="answer-content">
                {isRevealed ? (
                  <>
                    <div className="answer-text">{answer.text}</div>
                    <div className="answer-points">{answer.points}</div>
                  </>
                ) : (
                  <div className="answer-hidden">?</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AnswerBoard;
