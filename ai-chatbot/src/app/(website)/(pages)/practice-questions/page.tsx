"use client";

import Link from "next/link";
import { useState } from "react";

type Question = {
  subject: string;
  difficulty: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type QuizResponse = {
  success: boolean;
  message?: string;
  quiz?: Question[];
};

export default function PracticeQuestionsPage() {
  const [subject, setSubject] = useState("JavaScript");
  const [difficulty, setDifficulty] = useState("Easy");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    []
  );
  const [checkedQuestions, setCheckedQuestions] = useState<boolean[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const question = questions[current];

  async function generateQuestions(startNewPractice: boolean) {
    setLoading(true);
    setNotice("");

    if (startNewPractice) {
      setQuestions([]);
      setSelectedAnswers([]);
      setCheckedQuestions([]);
      setCurrent(0);
      setScore(0);
    }

    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ subject, difficulty }),
      });

      const data: QuizResponse = await response.json();

      if (!response.ok || !data.success || !Array.isArray(data.quiz)) {
        throw new Error(data.message || "AI questions could not be loaded.");
      }

      if (data.quiz.length === 0) {
        throw new Error("The AI did not return any questions. Please try again.");
      }

      if (startNewPractice) {
        setQuestions(data.quiz);
        setSelectedAnswers(Array(data.quiz.length).fill(null));
        setCheckedQuestions(Array(data.quiz.length).fill(false));
        setCurrent(0);
      } else {
        setQuestions((previous) => [...previous, ...data.quiz!]);
        setSelectedAnswers((previous) => [
          ...previous,
          ...Array(data.quiz!.length).fill(null),
        ]);
        setCheckedQuestions((previous) => [
          ...previous,
          ...Array(data.quiz!.length).fill(false),
        ]);
        setCurrent((previous) => previous + 1);
      }

      setNotice("");
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function goToQuestion(index: number) {
    if (index < 0 || index >= questions.length || loading) return;
    setCurrent(index);
  }

  function checkAnswer() {
    if (!question || selectedAnswers[current] === null || loading) return;
    if (checkedQuestions[current]) return;

    const isCorrect = selectedAnswers[current] === question.answer;

    setCheckedQuestions((previous) => {
      const updated = [...previous];
      updated[current] = true;
      return updated;
    });

    if (isCorrect) {
      setScore((previous) => previous + 1);
    }
  }

  async function nextQuestion() {
    if (current < questions.length - 1) {
      goToQuestion(current + 1);
      return;
    }

    await generateQuestions(false);
  }

  function getPageNumbers(): (number | string)[] {
    const total = questions.length;

    if (total <= 7) {
      return Array.from({ length: total }, (_, index) => index);
    }

    const pages = new Set<number>([
      0,
      total - 1,
      current,
      current - 1,
      current + 1,
    ]);

    if (current <= 3) {
      pages.add(1);
      pages.add(2);
      pages.add(3);
    }

    if (current >= total - 4) {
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
      <section className="bg-slate-950 px-5 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="text-sm text-indigo-300 hover:text-white">
            ← Back to Home
          </Link>

          <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">
            AI practice
          </p>

          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
            Test what you know.
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            Generate AI practice questions, check your answers, and improve
            your skills one question at a time.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
            Practice settings
          </p>

          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Choose a subject and difficulty
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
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
                disabled={loading}
                onChange={(event) => setSubject(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm disabled:bg-slate-50"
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
                disabled={loading}
                onChange={(event) => setDifficulty(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm disabled:bg-slate-50"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void generateQuestions(true)}
            disabled={loading}
            className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60"
          >
            {loading
              ? "Generating AI questions..."
              : questions.length > 0
                ? "Start a New Practice"
                : "Start AI Practice →"}
          </button>

          {notice && (
            <p
              role="status"
              className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800"
            >
              {notice}
            </p>
          )}
        </div>

        {question && (
          <div className="mt-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-slate-900">
                AI Practice
              </h2>
              <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                Question {current + 1} · Score {score}
              </span>
            </div>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
              <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                {question.subject} · {question.difficulty}
              </span>

              <h3 className="mt-6 text-xl font-bold leading-8 text-slate-900 sm:text-2xl">
                {question.question}
              </h3>

              <div className="mt-7 space-y-3">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswers[current] === index;
                  const isCorrect = question.answer === index;
                  let style =
                    "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50";

                  if (checkedQuestions[current] && isCorrect) {
                    style = "border-emerald-400 bg-emerald-50";
                  } else if (
                    checkedQuestions[current] &&
                    isSelected &&
                    !isCorrect
                  ) {
                    style = "border-rose-400 bg-rose-50";
                  } else if (isSelected) {
                    style = "border-indigo-500 bg-indigo-50";
                  }

                  return (
                    <button
                      key={`${index}-${option}`}
                      type="button"
                      disabled={checkedQuestions[current] || loading}
                      onClick={() =>
                        setSelectedAnswers((previous) => {
                          const updated = [...previous];
                          updated[current] = index;
                          return updated;
                        })
                      }
                      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${style}`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-bold text-slate-600 shadow-sm">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="flex-1 text-sm font-medium text-slate-800">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>

              {checkedQuestions[current] && (
                <div className="mt-6 rounded-xl bg-slate-50 p-4">
                  <p className="font-bold text-slate-900">
                    {selectedAnswers[current] === question.answer
                      ? "Correct answer!"
                      : `Correct answer: ${question.options[question.answer]}`}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {question.explanation}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() => goToQuestion(current - 1)}
                  disabled={current === 0 || loading}
                  className="rounded-xl border border-indigo-200 px-5 py-3 font-semibold text-indigo-700 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ← Previous
                </button>

                {!checkedQuestions[current] ? (
                  <button
                    type="button"
                    onClick={checkAnswer}
                    disabled={selectedAnswers[current] === null || loading}
                    className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check Answer
                  </button>
                ) : (
                  <span className="text-sm font-semibold text-slate-500">
                    Answer checked
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => void nextQuestion()}
                  disabled={loading}
                  className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60"
                >
                  {loading
                    ? "Loading..."
                    : current === questions.length - 1
                      ? "Generate 5 More →"
                      : "Next →"}
                </button>
              </div>
            </article>

            <nav
              aria-label="Practice question pages"
              className="mt-5 flex flex-wrap justify-center gap-2"
            >
              {getPageNumbers().map((page) =>
                typeof page === "string" ? (
                  <span
                    key={page}
                    className="px-2 py-2 font-bold text-slate-500"
                    aria-hidden="true"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={page}
                    type="button"
                    onClick={() => goToQuestion(page)}
                    aria-label={`Question ${page + 1}`}
                    aria-current={current === page ? "page" : undefined}
                    className={`h-11 min-w-11 rounded-xl px-3 font-semibold ${
                      current === page
                        ? "bg-indigo-600 text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-indigo-50"
                    }`}
                  >
                    {page + 1}
                  </button>
                )
              )}
            </nav>
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <h3 className="font-bold text-indigo-950">
            Want to study a topic first?
          </h3>
          <p className="mt-2 text-sm leading-6 text-indigo-900">
            Review lessons before attempting more practice.
          </p>
          <Link
            href="/tutorials"
            className="mt-4 inline-flex font-semibold text-indigo-700 hover:text-indigo-900"
          >
            Explore Tutorials →
          </Link>
        </div>
      </section>
    </main>
  );
}