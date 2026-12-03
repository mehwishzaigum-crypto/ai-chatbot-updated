"use client";

import Link from "next/link";
import { useState } from "react";

type QuizQuestion = {
  subject: string;
  difficulty: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type QuizApiResponse = {
  success: boolean;
  message?: string;
  quiz?: QuizQuestion[];
};

export default function MCQGeneratorPage() {
  const [subject, setSubject] = useState("JavaScript");
  const [difficulty, setDifficulty] = useState("Easy");
  const [quiz, setQuiz] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [checked, setChecked] = useState<boolean[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState("");

  const currentQuestion = quiz[currentPage];

  async function generateQuiz() {
    setNotice("");
    setQuiz([]);
    setAnswers([]);
    setChecked([]);
    setCurrentPage(0);
    setSubmitted(false);
    setIsGenerating(true);

    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, difficulty }),
      });

      const data: QuizApiResponse = await response.json();

      if (!response.ok || !data.success || !Array.isArray(data.quiz)) {
        throw new Error(data.message || "Could not generate the quiz.");
      }

      if (data.quiz.length === 0) {
        throw new Error("The AI did not return any questions. Please try again.");
      }

      setQuiz(data.quiz);
      setAnswers(Array(data.quiz.length).fill(null));
      setChecked(Array(data.quiz.length).fill(false));
      setCurrentPage(0);
      setNotice("Your AI-generated quiz is ready.");
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function chooseAnswer(optionIndex: number) {
    if (checked[currentPage]) return;

    setAnswers((previous) => {
      const updated = [...previous];
      updated[currentPage] = optionIndex;
      return updated;
    });
  }

  function checkAnswer() {
    if (answers[currentPage] === null || checked[currentPage]) return;

    setChecked((previous) => {
      const updated = [...previous];
      updated[currentPage] = true;
      return updated;
    });
  }

  function finishQuiz() {
    if (checked.some((isChecked) => !isChecked)) {
      setNotice(
        "Please check your answer on every question before viewing your score."
      );
      return;
    }

    setSubmitted(true);
    setNotice("");
  }

  const score = quiz.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  function getPageNumbers(): (number | string)[] {
    const total = quiz.length;
    if (total <= 7) {
      return Array.from({ length: total }, (_, index) => index);
    }

    const pages = new Set([
      0,
      total - 1,
      currentPage,
      currentPage - 1,
      currentPage + 1,
    ]);

    if (currentPage <= 3) {
      pages.add(1);
      pages.add(2);
      pages.add(3);
    }

    if (currentPage >= total - 4) {
      pages.add(total - 2);
      pages.add(total - 3);
      pages.add(total - 4);
    }

    const sorted = [...pages]
      .filter((page) => page >= 0 && page < total)
      .sort((a, b) => a - b);

    const result: (number | string)[] = [];
    sorted.forEach((page, index) => {
      if (index > 0 && page - sorted[index - 1] > 1) {
        result.push(`dots-${page}`);
      }
      result.push(page);
    });

    return result;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-indigo-950 via-slate-950 to-violet-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="text-sm text-indigo-300 hover:text-white">
            ← Back to Home
          </Link>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">
            Personalized practice
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold sm:text-5xl">
            Build a quiz.
            <span className="block text-indigo-300">Test your knowledge.</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            Choose a subject and difficulty to create an AI quiz, answer
            questions, and review explanations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
            Quiz settings
          </p>
          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Customize your practice
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Select a topic and level. The AI will create five questions.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="subject" className="mb-2 block text-sm font-semibold">
                Subject
              </label>
              <select
                id="subject"
                value={subject}
                disabled={isGenerating}
                onChange={(event) => setSubject(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                <option>JavaScript</option>
                <option>Python</option>
                <option>Data Structures</option>
                <option>Databases</option>
                <option>Algorithms</option>
              </select>
            </div>

            <div>
              <label htmlFor="difficulty" className="mb-2 block text-sm font-semibold">
                Difficulty
              </label>
              <select
                id="difficulty"
                value={difficulty}
                disabled={isGenerating}
                onChange={(event) => setDifficulty(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void generateQuiz()}
            disabled={isGenerating}
            className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {isGenerating ? "Generating..." : "Generate AI Quiz →"}
          </button>

          {notice && (
            <p role="status" className="mt-5 rounded-xl bg-indigo-50 p-4 text-sm text-indigo-800">
              {notice}
            </p>
          )}
        </div>

        {currentQuestion && (
          <div className="mt-8 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-slate-900">Your quiz</h2>
              <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                Question {currentPage + 1} of {quiz.length}
              </span>
            </div>

            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold uppercase text-indigo-600">
                {currentQuestion.subject} · {currentQuestion.difficulty}
              </p>
              <h3 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                {currentQuestion.question}
              </h3>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((option, optionIndex) => {
                  const selected = answers[currentPage] === optionIndex;
                  const correct = currentQuestion.answer === optionIndex;
                  let style =
                    "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50";

                  if (checked[currentPage] && correct) {
                    style = "border-emerald-400 bg-emerald-50";
                  } else if (checked[currentPage] && selected && !correct) {
                    style = "border-rose-400 bg-rose-50";
                  } else if (selected) {
                    style = "border-indigo-500 bg-indigo-50";
                  }

                  return (
                    <button
                      key={`${optionIndex}-${option}`}
                      type="button"
                      disabled={checked[currentPage]}
                      onClick={() => chooseAnswer(optionIndex)}
                      className={`rounded-xl border p-4 text-left text-sm font-medium text-slate-700 ${style}`}
                    >
                      <span className="mr-3 font-bold text-indigo-600">
                        {String.fromCharCode(65 + optionIndex)}.
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {checked[currentPage] && (
                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">
                    {answers[currentPage] === currentQuestion.answer
                      ? "Correct answer!"
                      : `Correct answer: ${currentQuestion.options[currentQuestion.answer]}`}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-6">
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
                  disabled={currentPage === 0}
                  className="rounded-xl border border-indigo-200 px-5 py-3 font-semibold text-indigo-700 disabled:opacity-40"
                >
                  ← Previous
                </button>

                {!checked[currentPage] ? (
                  <button
                    type="button"
                    onClick={checkAnswer}
                    disabled={answers[currentPage] === null}
                    className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white disabled:opacity-40"
                  >
                    Check Answer
                  </button>
                ) : currentPage === quiz.length - 1 && !submitted ? (
                  <button
                    type="button"
                    onClick={finishQuiz}
                    className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white"
                  >
                    Check My Score
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) => Math.min(quiz.length - 1, page + 1))
                  }
                  disabled={currentPage === quiz.length - 1}
                  className="rounded-xl border border-indigo-200 px-5 py-3 font-semibold text-indigo-700 disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            </article>

            <nav aria-label="Quiz question pages" className="flex flex-wrap justify-center gap-2">
              {getPageNumbers().map((page) =>
                typeof page === "string" ? (
                  <span key={page} className="px-2 py-2 font-bold text-slate-500">
                    …
                  </span>
                ) : (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    aria-label={`Go to question ${page + 1}`}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`h-11 min-w-11 rounded-xl px-3 font-semibold ${
                      currentPage === page
                        ? "bg-indigo-600 text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {page + 1}
                  </button>
                )
              )}
            </nav>

            {submitted && (
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
                <p className="text-sm font-semibold text-indigo-700">QUIZ RESULTS</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {score} / {quiz.length} correct
                </h2>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">Need help preparing?</h2>
          <p className="mt-2 text-sm text-slate-600">
            Review lessons and practice the core concepts before another quiz.
          </p>
          <Link
            href="/tutorials"
            className="mt-4 inline-flex font-semibold text-indigo-600 hover:text-indigo-800"
          >
            Explore Tutorials →
          </Link>
        </div>
      </section>
    </main>
  );
}