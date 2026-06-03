# Jelly Fall

A falling-block puzzle game for Android, built with React Native + Expo.  
Connect jellies of the same color to make them disappear and chain reactions!

## Features

- 6×12 grid falling-block gameplay
- Connect 4 or more same-colored jellies to clear them
- Chain reactions for bonus points
- Smooth controls: move left/right, rotate clockwise/counter-clockwise

## Tech Stack

- React Native
- Expo (SDK 54)
- TypeScript

## Getting Started

### Prerequisites

- Node.js
- Expo Go app on your Android device

### Installation

```bash
git clone https://github.com/hisao5232/jelly-fall.git
cd jelly-fall
npm install
npx expo start
```

Scan the QR code with Expo Go to run the app.

## Project Structure
```
src/
├── screens/
│   ├── HomeScreen.tsx    # Title screen with ranking
│   └── GameScreen.tsx    # Main game screen
├── components/
│   └── PuyoCell.tsx      # Single cell component
├── utils/
│   ├── constants.ts      # Game constants and colors
│   ├── puyoUtils.ts      # Puyo movement and rotation
│   └── chainUtils.ts     # Chain reaction logic
└── types/
└── index.ts          # TypeScript type definitions
```

## License

MIT License  
© go-pro-world.net 2026

## Disclaimer

This game is an original work created for learning purposes.  
Inspired by classic falling-block puzzle games.
