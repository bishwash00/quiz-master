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
    question:
      "Which language is commonly used to add interactivity to web pages?",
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
  const [quizComplete, setQuizComplete] = useState(false);
  const [activeCard, setActiveCard] = useState(1);
  const [answers, setAnswers] = useState({});

  const selectedAnswer = answers[activeCard] ?? null;
  const progress = Math.round((activeCard / questions.length) * 100);
  const correctAnswers = questions.filter(
    (question, index) => answers[index + 1] === question.answer,
  ).length;
  const answeredQuestions = Object.keys(answers).length;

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

      {quizStatus && !quizComplete && (
        <main className="quiz-screen">
          <div className="quiz-progress">
            <span>10 Questions</span>
            <ProgressBar progress={progress} />
          </div>
          <QuestionCard
            key={questions[activeCard - 1].question}
            number={activeCard}
            question={questions[activeCard - 1].question}
            choices={questions[activeCard - 1].choices}
            answer={questions[activeCard - 1].answer}
            selectedAnswer={selectedAnswer}
            onSelectAnswer={handleSelectAnswer}
          />

          <Navigation
            onNext={handleNext}
            onPrevious={handlePrevious}
            activeCard={activeCard}
            onSubmit={() => setQuizComplete(true)}
          />
        </main>
      )}

      {quizComplete && (
        <ResultsCard
          score={correctAnswers}
          total={questions.length}
          incorrect={answeredQuestions - correctAnswers}
          unanswered={questions.length - answeredQuestions}
          onRestart={handleRestart}
        />
      )}
    </div>
  );

  function handleNext() {
    if (activeCard < 10) setActiveCard((activeCard) => activeCard + 1);
  }

  function handlePrevious() {
    setActiveCard((activeCard) => activeCard - 1);
  }

  function handleSelectAnswer(choice) {
    setAnswers((previous) => ({ ...previous, [activeCard]: choice }));
  }

  function handleRestart() {
    setQuizStatus(false);
    setQuizComplete(false);
    setActiveCard(1);
    setAnswers({});
  }
}

function ProgressBar({ progress }) {
  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-label="Quiz progress"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={progress}
    >
      <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
    </div>
  );
}

function QuestionCard({
  number,
  question,
  choices,
  answer,
  selectedAnswer,
  onSelectAnswer,
}) {
  return (
    <section className="question-card">
      <h2>
        {number}. {question}
      </h2>
      <ul className="answer-options ">
        {choices.map((choice) => {
          const selected = choice === selectedAnswer;
          const className =
            selectedAnswer === null
              ? ""
              : choice === answer
                ? "is-correct"
                : selected
                  ? "is-wrong"
                  : "";

          return (
            <li key={choice}>
              <button
                type="button"
                className={`answer-option ${className}`}
                aria-pressed={selected}
                onClick={() => onSelectAnswer(choice)}
                disabled={selectedAnswer ? true : false}
              >
                {choice}
              </button>
            </li>
          );
        })}
      </ul>
      {selectedAnswer ? (
        <p className="correct-answer">Correct answer: {answer}</p>
      ) : (
        ""
      )}
    </section>
  );
}

function Navigation({ onNext, activeCard, onPrevious, onSubmit }) {
  return (
    <nav className="quiz-navigation" aria-label="Quiz navigation">
      <button
        className="secondary-button"
        type="button"
        disabled={activeCard <= 1}
        onClick={onPrevious}
      >
        Previous
      </button>
      {activeCard < 10 ? (
        <button type="button" onClick={onNext}>
          Next
        </button>
      ) : (
        <button type="button" onClick={onSubmit}>
          Submit
        </button>
      )}
    </nav>
  );
}

function ResultsCard({ score, total, incorrect, unanswered, onRestart }) {
  const accuracy = Math.round((score / total) * 100);

  return (
    <section className="results-card" aria-labelledby="results-title">
      <h1 id="results-title">Quiz Results</h1>
      <div className="results-divider" />

      <div className="results-grid">
        <div className="score-block">
          <span className="result-label">Your score</span>
          <p className="score-value">
            {score}
            <span> / {total}</span>
          </p>
        </div>

        <div className="accuracy-block">
          <span className="result-label">Accuracy</span>
          <p className="accuracy-value">{accuracy}%</p>
        </div>

        <dl className="breakdown">
          <div>
            <dt>Correct</dt>
            <dd>{score}</dd>
          </div>
          <div>
            <dt>Incorrect</dt>
            <dd>{incorrect}</dd>
          </div>
          <div>
            <dt>Unanswered</dt>
            <dd>{unanswered}</dd>
          </div>

          <div>
            <button
              type="button"
              className="restart-button"
              onClick={onRestart}
            >
              Restart the quiz
            </button>
          </div>
        </dl>
      </div>
    </section>
  );
}
