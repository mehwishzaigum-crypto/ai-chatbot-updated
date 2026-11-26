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
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  async function generateQuiz() {
    setNotice("");
    setQuiz([]);
    setAnswers([]);
    setSubmitted(false);
    setIsGenerating(true);

    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject,
          difficulty,
        }),
      });

      const data: QuizApiResponse = await response.json();

      if (!response.ok || !data.success || !Array.isArray(data.quiz)) {
        throw new Error(data.message || "Could not generate the quiz.");
      }

      setQuiz(data.quiz);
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

  function submitQuiz() {
    if (answers.length !== quiz.length || answers.some((answer) => answer === undefined)) {
      setNotice("Please answer every question before checking your score.");
      return;
    }

    setSubmitted(true);
    setNotice("");
  }

  function updateSubject(value: string) {
    setSubject(value);
    setQuiz([]);
    setAnswers([]);
    setSubmitted(false);
    setNotice("");
  }

  function updateDifficulty(value: string) {
    setDifficulty(value);
    setQuiz([]);
    setAnswers([]);
    setSubmitted(false);
    setNotice("");
  }

  const score = quiz.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-indigo-950 via-slate-950 to-violet-950 px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="text-sm text-indigo-300 hover:text-white"
          >
            ← Back to Home
          </Link>

          <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">
            Personalized practice
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold sm:text-5xl">
            Build a quiz.
            <span className="block text-indigo-300">
              Test your knowledge.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            Choose a subject and difficulty to generate AI-created multiple
            choice questions, review explanations, and check your score.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
              Quiz settings
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              Customize your practice
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Choose a topic and level. The AI will create five questions.
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Subject
              </label>

              <select
                id="subject"
                value={subject}
                disabled={isGenerating}
                onChange={(event) => updateSubject(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400 disabled:bg-slate-50"
              >
                <option>JavaScript</option>
                <option>Python</option>
                <option>Data Structures</option>
                <option>Databases</option>
                <option>Algorithms</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="difficulty"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Difficulty
              </label>

              <select
                id="difficulty"
                value={difficulty}
                disabled={isGenerating}
                onChange={(event) => updateDifficulty(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400 disabled:bg-slate-50"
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
            className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isGenerating ? "Generating..." : "Generate AI Quiz →"}
          </button>

          {notice && (
            <p
              role="status"
              className="mt-5 rounded-xl bg-indigo-50 p-4 text-sm leading-6 text-indigo-800"
            >
              {notice}
            </p>
          )}
        </div>

        {quiz.length > 0 && (
          <div className="mt-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-slate-900">
                Your quiz
              </h2>

              <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                {quiz.length} questions
              </span>
            </div>

            {quiz.map((question, questionIndex) => (
              <article
                key={`${questionIndex}-${question.question}`}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Question {questionIndex + 1} · {question.difficulty}
                </p>

                <h3 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                  {question.question}
                </h3>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => {
                    const isSelected = answers[questionIndex] === optionIndex;
                    const isCorrect = question.answer === optionIndex;

                    let style =
                      "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50";

                    if (submitted && isCorrect) {
                      style = "border-emerald-400 bg-emerald-50";
                    } else if (submitted && isSelected && !isCorrect) {
                      style = "border-rose-400 bg-rose-50";
                    } else if (isSelected) {
                      style = "border-indigo-500 bg-indigo-50";
                    }

                    return (
                      <button
                        key={`${optionIndex}-${option}`}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((previous) => {
                            const updated = [...previous];
                            updated[questionIndex] = optionIndex;
                            return updated;
                          })
                        }
                        className={`rounded-xl border p-4 text-left text-sm font-medium text-slate-700 transition ${style} disabled:cursor-default`}
                      >
                        <span className="mr-3 font-bold text-indigo-600">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>
                        {option}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-5 rounded-xl bg-slate-50 p-4">
                    <p className="font-semibold text-slate-900">
                      {answers[questionIndex] === question.answer
                        ? "Correct answer!"
                        : `Correct answer: ${question.options[question.answer]}`}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {question.explanation}
                    </p>
                  </div>
                )}
              </article>
            ))}

            {!submitted ? (
              <button
                type="button"
                onClick={submitQuiz}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                Check My Score
              </button>
            ) : (
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
                <p className="text-sm font-semibold text-indigo-700">
                  QUIZ RESULTS
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {score} / {quiz.length} correct
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {score === quiz.length
                    ? "Excellent work! You answered every question correctly."
                    : "Review the explanations and try another quiz to improve."}
                </p>

                <button
                  type="button"
                  onClick={() => void generateQuiz()}
                  disabled={isGenerating}
                  className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  {isGenerating ? "Generating..." : "Generate Another Quiz"}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">
            Need help preparing?
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Review lessons and practice the core concepts before attempting
            another quiz.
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