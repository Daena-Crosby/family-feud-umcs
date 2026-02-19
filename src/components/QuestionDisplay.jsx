import React from 'react';
import '../styles/components.css';

function QuestionDisplay({ question }) {
  return (
    <div className="question-display">
      <h2 className="question-text">{question}</h2>
    </div>
  );
}

export default QuestionDisplay;
