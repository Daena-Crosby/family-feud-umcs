# Family Feud - Computing Icebreaker Game

A Family Feud-style game built with React for Computing Society icebreakers. Features computing-themed questions with 5 main rounds plus a Fast Money finale.

## Features

- 🎮 Classic Family Feud gameplay
- 💻 Computing-themed questions and answers
- 👥 Two-team competition
- ⚡ Fast Money round with 60-second timer
- 🎨 Beautiful, modern UI with animations
- 🎯 Host-controlled gameplay

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown (typically `http://localhost:5173`)

## How to Play

1. **Setup**: Enter team names (or use defaults "Team 1" and "Team 2")
2. **Rounds 1-5**: 
   - Teams take turns guessing answers
   - Host clicks on answer slots to reveal them
   - Points are awarded based on answer popularity
   - Use "Add Strike" for wrong answers (3 strikes = steal opportunity)
   - Click "Next Round" when all answers are revealed or 3 strikes occur
3. **Fast Money**: 
   - The team with the highest score plays
   - 60 seconds to answer 5 quick-fire questions
   - Points awarded for correct answers
4. **Winner**: Team with highest total score wins!

## Game Rounds

1. **Programming Languages** - Name a programming language students are most likely to learn first
2. **Debugging Nightmares** - What's the most common cause of bugs in student code?
3. **Tech Essentials** - Name a piece of tech every computing student can't live without
4. **Famous Figures** - Name a famous person in computing history
5. **Student Life Humor** - What's the top excuse for missing a coding deadline?

## Tech Stack

- React 18
- Vite
- CSS3 with animations

## Project Structure

```
src/
├── App.jsx                 # Main application component
├── components/             # React components
│   ├── GameBoard.jsx      # Main game interface
│   ├── AnswerBoard.jsx    # Answer display and reveal
│   ├── ScoreBoard.jsx     # Team scores
│   ├── QuestionDisplay.jsx # Question display
│   ├── RoundIndicator.jsx # Round counter
│   └── FastMoney.jsx      # Fast Money round
├── data/
│   └── gameData.js        # All questions and answers
├── styles/
│   ├── App.css            # Main app styles
│   └── components.css     # Component styles
└── utils/
    └── gameLogic.js       # Game logic utilities
```

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

MIT
