import { useState } from "react";

const questions = [
  {
    question: "What does HTML stand for?",
    choices: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperText and links Markup Language",
      "Home Tool Markup Language",
    ],
    answer: "HyperText Markup Language",
  },
  {
    question: "What does CSS stand for?",
    choices: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    question: "Which language is commonly used to add interactivity to web pages?",
    choices: ["JavaScript", "SQL", "C", "Bash"],
    answer: "JavaScript",
  },
  {
    question: "Which HTML element creates a hyperlink?",
    choices: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>",
  },
  {
    question: "Which CSS property changes the text color?",
    choices: ["font-style", "background", "color", "text-weight"],
    answer: "color",
  },
  {
    question: "Which React hook is used to add state to a function component?",
    choices: ["useEffect", "useState", "useRef", "useContext"],
    answer: "useState",
  },
  {
    question: "What does JSON stand for?",
    choices: [
      "JavaScript Object Notation",
      "Java Standard Output Network",
      "Joined System Object Names",
      "JavaScript Online Notation",
    ],
    answer: "JavaScript Object Notation",
  },
  {
    question: "Which HTTP status code means “Not Found”?",
    choices: ["200", "301", "404", "500"],
    answer: "404",
  },
  {
    question: "Which HTML element is used to display an image?",
    choices: ["<image>", "<picture>", "<img>", "<src>"],
    answer: "<img>",
  },
  {
    question: "Which Git command creates a new local copy of a repository?",
    choices: ["git push", "git clone", "git merge", "git status"],
    answer: "git clone",
  },
];

export default function App() {
  const [quizStatus, setQuizStatus] = useState(false);

  return (
    <div className="app">
      <header className="logo">
        <h1>QUIZ MASTER</h1>
        <p>Test your knowledge with our interactive tech quiz!</p>
      </header>

      {!quizStatus && (
        <button
          className="start-button"
          type="button"
          onClick={() => setQuizStatus(true)}
        >
          Start the quiz
        </button>
      )}

      {quizStatus && (
        <main className="quiz-screen">
          <div className="quiz-progress">
            <span>10 Sample Questions</span>
            <ProgressBar />
          </div>

          {questions.map((question, index) => (
            <QuestionCard
              key={question.question}
              number={index + 1}
              question={question.question}
              choices={question.choices}
              answer={question.answer}
            />
          ))}
          <Navigation />
        </main>
      )}
    </div>
  );
}

function ProgressBar() {
  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-label="Quiz progress"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow="20"
    >
      <div className="progress-bar-fill" />
    </div>
  );
}

function QuestionCard({ number, question, choices, answer }) {
  return (
    <section className="question-card">
      <h2>{number}. {question}</h2>
      <ul className="answer-options">
        {choices.map((choice) => (
          <li
            className={`answer-option ${choice === answer ? "is-correct" : ""}`}
            key={choice}
          >
            {choice}
          </li>
        ))}
      </ul>
      <p className="correct-answer">Correct answer: {answer}</p>
    </section>
  );
}

function Navigation() {
  return (
    <nav className="quiz-navigation" aria-label="Quiz navigation">
      <button className="secondary-button" type="button" disabled>
        Previous
      </button>
      <button type="button">Next</button>
    </nav>
  );
}
