"use client";

import Link from "next/link";
import { useState } from "react";

const tutorials = [
  {
    number: "01",
    category: "Web Development",
    title: "Creating Multiple Components in Next.js",
    description:
      "Learn reusable components and how to organize your Next.js project.",
    duration: "5 lesson sections",
    level: "Beginner",
    href: "/lessons/nextjs-components",
  },
  {
    number: "02",
    category: "Programming",
    title: "Programming Logic with Python",
    description:
      "Learn Python variables, conditions, loops, and functions with a beginner-friendly lesson.",
    duration: "5 lesson sections",
    level: "Beginner",
    href: "/lessons/python-basics",
  },
  {
    number: "03",
    category: "Computer Science",
    title: "Data Structures Essentials",
    description:
      "Learn how arrays, stacks, queues, and linked lists organize information.",
    duration: "5 lesson sections",
    level: "Beginner",
    href: "/lessons/data-structures",
  },
  {
    number: "04",
    category: "Database",
    title: "SQL and Database Basics",
    description:
      "Learn tables, SQL queries, filtering, and sorting database information.",
    duration: "5 lesson sections",
    level: "Beginner",
    href: "/lessons/sql-basics",
  },
  {
    number: "05",
    category: "Problem Solving",
    title: "Algorithms Made Simple",
    description:
      "Learn searching, sorting, recursion, and how algorithms solve problems.",
    duration: "5 lesson sections",
    level: "Beginner",
    href: "/lessons/algorithms-basics",
  },
  {
    number: "06",
    category: "Modern Development",
    title: "Getting Started with TypeScript",
    description:
      "Learn TypeScript types, functions, interfaces, and how types help catch mistakes.",
    duration: "5 lesson sections",
    level: "Beginner",
    href: "/lessons/typescript-basics",
  },
];

const lessonsPerPage = 3;

export default function TutorialsPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(tutorials.length / lessonsPerPage);
  const startIndex = (currentPage - 1) * lessonsPerPage;
  const visibleTutorials = tutorials.slice(
    startIndex,
    startIndex + lessonsPerPage
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-white px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            ← Back to Home
          </Link>

          <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
                Your learning library
              </p>

              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Small lessons.
                <span className="block text-indigo-600">Stronger skills.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Explore guided learning paths designed to make Computer
                Science and programming easier to understand.
              </p>

              <Link
                href="/computer-science"
                className="mt-8 inline-flex rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-700"
              >
                Explore subjects →
              </Link>
            </div>

            <div className="rounded-3xl bg-indigo-50 p-7 sm:p-9">
              <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                A simple learning plan
              </p>

              <h2 className="mt-3 text-2xl font-bold text-slate-900">
                Learn at your own pace
              </h2>

              <div className="mt-7 space-y-5">
                {[
                  {
                    title: "Choose a topic",
                    detail: "Find a subject that matches your goals.",
                  },
                  {
                    title: "Understand the basics",
                    detail: "Build your knowledge step by step.",
                  },
                  {
                    title: "Practice what you learn",
                    detail: "Use examples to strengthen your skills.",
                  },
                ].map((step, index) => (
                  <div key={step.title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white font-bold text-indigo-700 shadow-sm">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
            Browse tutorials
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Find your next lesson
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Pick a learning path to explore its subject and continue building
            your technical knowledge.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTutorials.map((tutorial) => (
            <article
              key={tutorial.number}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                  {tutorial.category}
                </span>

                <span className="text-sm font-bold text-slate-300">
                  {tutorial.number}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {tutorial.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                {tutorial.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
                  {tutorial.duration}
                </span>
                <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
                  {tutorial.level}
                </span>
              </div>

              <Link
                href={tutorial.href}
                className="mt-5 inline-flex items-center font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Start Learning →
              </Link>
            </article>
          ))}
        </div>

        <nav
          aria-label="Tutorial pages"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={currentPage === 1}
            className="rounded-xl border border-indigo-200 px-5 py-3 font-semibold text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={currentPage === page ? "page" : undefined}
                className={`h-11 min-w-11 rounded-xl px-3 font-semibold ${
                  currentPage === page
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-indigo-50"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            type="button"
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            disabled={currentPage === totalPages}
            className="rounded-xl border border-indigo-200 px-5 py-3 font-semibold text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next →
          </button>
        </nav>

        <p className="mt-3 text-center text-sm text-slate-500">
          Page {currentPage} of {totalPages}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20">
        <div className="rounded-3xl bg-slate-950 px-7 py-10 text-white sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Want help with a difficult lesson?
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-300">
            Use Edu2Skill to explore concepts and prepare questions while you
            study.
          </p>

          <Link
            href="/ai-chat"
            className="mt-7 inline-flex rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white hover:bg-indigo-400"
          >
            Visit AI Assistant →
          </Link>
        </div>
      </section>
    </main>
  );
}