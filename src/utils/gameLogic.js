export const calculateRoundScore = (answers, revealedAnswers) => {
  return answers.reduce((total, answer, index) => {
    return total + (revealedAnswers[index] ? answer.points : 0);
  }, 0);
};

export const checkAnswerMatch = (guess, answers) => {
  const normalizedGuess = guess.toLowerCase().trim();
  return answers.findIndex(
    answer => answer.text.toLowerCase().trim() === normalizedGuess
  );
};

export const allAnswersRevealed = (revealedAnswers) => {
  return revealedAnswers.every(revealed => revealed);
};

export const canSteal = (strikes) => {
  return strikes >= 3;
};
