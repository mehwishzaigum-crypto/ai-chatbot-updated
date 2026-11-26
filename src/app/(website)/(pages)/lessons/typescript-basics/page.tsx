"use client";

import { useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

type DebugApiResponse = {
  success: boolean;
  reply?: string;
  message?: string;
  error?: string;
};

const suggestedQuestions = [
  "What is a type in TypeScript?",
  "What is an interface?",
  "Why use TypeScript instead of JavaScript?",
];

export default function TypeScriptBasicsLesson() {
  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! Ask me a question about this TypeScript lesson.",
    },
  ]);

  async function sendMessage(text = question) {
  const cleanedQuestion = text.trim();

  if (!cleanedQuestion || isLoading) return;

  const conversation: ChatMessage[] = [
    ...messages,
    { role: "user", text: cleanedQuestion },
  ];

  setMessages(conversation);
  setQuestion("");
  setIsLoading(true);

  try {
    const response = await fetch("/api/debug", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: conversation,
        lesson:
          "Getting Started with TypeScript: types, variables, functions, and interfaces. Explain to a beginner in simple English.",
      }),
    });

    const data: DebugApiResponse = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.error || data.message || "The assistant could not answer."
      );
    }

    const answer = data.reply || data.message;

    if (!answer) {
      throw new Error("The assistant returned an empty answer.");
    }

    setMessages((previous) => [
      ...previous,
      { role: "assistant", text: answer },
    ]);
  } catch (error) {
    setMessages((previous) => [
      ...previous,
      {
        role: "assistant",
        text:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      },
    ]);
  } finally {
    setIsLoading(false);
  }
}

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-800 px-6 py-16 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-200">
            Edu2Skill Learning Center
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Getting Started with TypeScript
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Learn how TypeScript adds types to JavaScript and helps you catch
            mistakes while writing code.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-white/10 px-4 py-2">
              TypeScript
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2">
              Beginner friendly
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-6 px-6 py-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            1. What is TypeScript?
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            TypeScript builds on JavaScript by letting you describe what kind
            of values your code uses. This can help you find some mistakes
            before running your program.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            2. Add types to variables
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            A type tells TypeScript what kind of value a variable should hold.
            Here, <code>score</code> is a number and <code>studentName</code>{" "}
            is text.
          </p>
          <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-6 text-green-300">
{`let score: number = 95;
let studentName: string = "Alex";
let passed: boolean = true;

console.log(studentName, score, passed);`}
          </pre>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            3. Type function inputs and output
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            You can describe the types a function accepts and the type of value
            it returns.
          </p>
          <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-6 text-green-300">
{`function add(a: number, b: number): number {
  return a + b;
}

console.log(add(2, 3));`}
          </pre>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            4. Use interfaces to describe objects
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            An interface describes the properties an object should have. In
            this example, a <code>Student</code> object needs a name and score.
          </p>
          <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-6 text-green-300">
{`interface Student {
  name: string;
  score: number;
}

const learner: Student = {
  name: "Alex",
  score: 95,
};`}
          </pre>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            5. TypeScript helps catch mistakes
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            If you try to put a value of the wrong type into a variable,
            TypeScript can show a warning in your editor. Types help make
            expectations clearer as a project grows.
          </p>
          <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-6 text-green-300">
{`let age: number = 20;

// TypeScript will warn about this:
age = "twenty";`}
          </pre>
        </section>

        <section className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <h2 className="text-2xl font-bold text-blue-950">
            What you learned
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
            <li>TypeScript adds type information to JavaScript.</li>
            <li>Types describe values such as numbers, text, and booleans.</li>
            <li>Function types describe inputs and returned values.</li>
            <li>Interfaces describe the shape of objects.</li>
            <li>Types can help catch mistakes while writing code.</li>
          </ul>
          <p className="mt-5 font-medium text-blue-900">
            Open the floating assistant in the bottom-right corner to ask
            questions about this lesson.
          </p>
        </section>
      </div>

      <button
        type="button"
        onClick={() => setChatOpen((open) => !open)}
        aria-label={chatOpen ? "Close lesson assistant" : "Open lesson assistant"}
        aria-expanded={chatOpen}
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-blue-700 text-white shadow-xl transition hover:scale-105 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        {chatOpen ? (
          <span className="text-3xl" aria-hidden="true">
            ×
          </span>
        ) : (
          <span className="text-2xl" aria-hidden="true">
            💬
          </span>
        )}
      </button>

      {chatOpen && (
        <section
          aria-label="TypeScript lesson assistant"
          className="fixed bottom-24 right-4 z-50 flex h-[480px] max-h-[65vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:right-6"
        >
          <div className="flex items-center justify-between bg-blue-800 px-4 py-4 text-white">
            <div>
              <h2 className="font-bold">Lesson Assistant</h2>
              <p className="mt-1 text-xs text-blue-100">
                Getting Started with TypeScript
              </p>
            </div>

            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-3 py-2 text-xl hover:bg-blue-700"
            >
              ×
            </button>
          </div>

          <div
            aria-live="polite"
            className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4"
          >
            {messages.length === 1 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Suggested questions
                </p>

                {suggestedQuestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuestion(suggestion)}
                    className="block w-full rounded-xl border border-blue-200 bg-white px-3 py-3 text-left text-sm text-slate-700 transition hover:border-blue-500 hover:bg-blue-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <p
                  className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-blue-700 text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}

            {isLoading && (
              <p role="status" className="text-sm text-slate-500">
                Edu2Skill assistant is typing...
              </p>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage();
            }}
            className="flex gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              disabled={isLoading}
              placeholder="Ask about this lesson..."
              aria-label="Your lesson question"
              className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
            />

            <button
              type="submit"
              disabled={!question.trim() || isLoading}
              className="rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Sending..." : "Send"}
            </button>
          </form>
        </section>
      )}
    </main>
  );
}