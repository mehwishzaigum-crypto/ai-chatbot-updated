"use client";

import Link from "next/link";
import { useState } from "react";

const suggestions = [
  "Explain variables in Python",
  "What are data structures?",
  "How do JavaScript promises work?",
  "Help me understand recursion",
];

type Message = {
  role: "user" | "assistant";
  text: string;
};

type DebugApiResponse = {
  success: boolean;
  reply?: string;
  error?: string;
  message?: string;
};

export default function AIChatPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [notice, setNotice] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage(text = question) {
    const cleaned = text.trim();

    if (!cleaned) {
      setNotice("Please type a question first.");
      return;
    }

    if (isLoading) return;

    const conversation: Message[] = [
      ...messages,
      { role: "user", text: cleaned },
    ];

    setNotice("");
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
          lesson: "Computer Science, programming, and coding questions",
        }),
      });

      const data: DebugApiResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || data.message || "The AI assistant could not answer."
        );
      }

      const answer = data.reply || data.message;

      if (!answer) {
        throw new Error("The AI assistant returned an empty answer.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", text: answer },
      ]);
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function startNewConversation() {
    setMessages([]);
    setQuestion("");
    setNotice("");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="border-b border-slate-200 bg-white px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
            >
              ← Back to Home
            </Link>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              AI Learning Assistant
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Your companion for Computer Science and coding.
            </p>
          </div>





          <span className="hidden items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            AI assistant
          </span>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Learning tools</h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Choose a section to explore more learning resources.
          </p>

          <nav className="mt-5 space-y-2">
            {[
              { label: "Computer Science", href: "/computer-science" },
              { label: "Programming Help", href: "/programming-help" },
              { label: "Tutorials", href: "/tutorials" },
              { label: "Practice Questions", href: "/practice-questions" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"
              >
                {item.label} →
              </Link>
            ))}
          </nav>

          <div className="mt-6 rounded-xl bg-indigo-50 p-4">
            <p className="text-sm font-semibold text-indigo-900">
              Learning tip
            </p>

            <p className="mt-2 text-sm leading-6 text-indigo-800">
              Ask specific questions and mention your programming language
              for more focused guidance.
            </p>
          </div>
        </aside>

        <div className="flex min-h-[620px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-xl text-white">
              ✦
            </div>

            <div>
              <h2 className="font-bold text-slate-900">
                Edu2Skill Assistant
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Ask about concepts, code, and study topics
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-8">
            {messages.length === 0 ? (
              <div className="m-auto w-full max-w-2xl py-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-50 text-3xl text-indigo-600">
                  ✦
                </div>

                <h3 className="mt-6 text-center text-2xl font-bold text-slate-900">
                  What would you like to learn?
                </h3>

                <p className="mx-auto mt-3 max-w-md text-center text-sm leading-6 text-slate-500">
                  Ask a programming question or choose one of the suggested
                  topics below to get started.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void sendMessage(suggestion)}
                      className="rounded-xl border border-slate-200 p-4 text-left text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {suggestion}
                      <span className="ml-2 text-indigo-600">↗</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {messages.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`flex ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 ${
                        message.role === "user"
                          ? "rounded-br-sm bg-indigo-600 text-white"
                          : "rounded-bl-sm bg-slate-100 text-slate-700"
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <p role="status" className="text-sm text-slate-500">
                    Edu2Skill Assistant is thinking...
                  </p>
                )}

                <button
                  type="button"
                  onClick={startNewConversation}
                  disabled={isLoading}
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
                >
                  Start a new conversation
                </button>
              </div>
            )}

            {notice && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-800"
              >
                {notice}
              </p>
            )}
          </div>

          <form
            className="border-t border-slate-100 bg-white p-4 sm:p-5"
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage();
            }}
          >
            <label
              htmlFor="question"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Your question
            </label>

            <div className="flex items-end gap-3">
              <textarea
                id="question"
                value={question}
                disabled={isLoading}
                onChange={(event) => {
                  setQuestion(event.target.value);
                  setNotice("");
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    void sendMessage();
                  }
                }}
                placeholder="Ask something about programming..."
                rows={2}
                className="min-h-14 flex-1 resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
              />

              <button
                type="submit"
                disabled={!question.trim() || isLoading}
                className="rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? "Thinking..." : "Send ↗"}
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              The assistant can use earlier messages in this conversation.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}