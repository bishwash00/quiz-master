# Quiz Master

Quiz Master is a responsive React quiz application for testing basic web development and programming knowledge.

## Features

- 10 multiple-choice questions about HTML, CSS, JavaScript, React, JSON, HTTP, and Git
- Progress indicator showing quiz completion
- Previous and next question navigation
- Immediate answer feedback with correct-answer reveal
- Final score, accuracy, and answer breakdown
- Responsive layout for desktop and mobile screens
- Accessible controls and reduced-motion support

## Tech Stack

- React 19
- Create React App
- JavaScript
- CSS

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## Available Scripts

### `npm start`

Runs the app in development mode.

### `npm test`

Starts the interactive test runner.

### `npm run build`

Creates an optimized production build in the `build` directory.

### `npm run eject`

Exports the Create React App configuration. This is a one-way operation and is usually not needed.

## Project Structure

```text
src/
  App.js       # Quiz data and application components
  index.css    # Layout, component styles, and responsive styles
  index.js     # React application entry point
public/        # Static public assets
```

## Quiz Flow

1. Start the quiz.
2. Choose one answer for each question.
3. Move between questions using Previous and Next.
4. Submit the final answer from the last question.
5. Review the score, accuracy, correct answers, incorrect answers, and unanswered questions.
