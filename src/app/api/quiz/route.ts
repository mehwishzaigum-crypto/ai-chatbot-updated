import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type GeneratedQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          message: "The OpenAI API key is missing from the server setup.",
        },
        { status: 500 }
      );
    }

    const body = await request.json().catch(() => null);
    const subject =
      body && typeof body.subject === "string" ? body.subject.trim() : "";
    const difficulty =
      body && typeof body.difficulty === "string"
        ? body.difficulty.trim()
        : "";

    const allowedSubjects = [
      "JavaScript",
      "Python",
      "Data Structures",
      "Databases",
      "Algorithms",
    ];
    const allowedDifficulties = ["Easy", "Medium", "Hard"];

    if (!allowedSubjects.includes(subject)) {
      return NextResponse.json(
        { success: false, message: "Please select a valid quiz subject." },
        { status: 400 }
      );
    }

    if (!allowedDifficulties.includes(difficulty)) {
      return NextResponse.json(
        { success: false, message: "Please select a valid difficulty." },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions: `
        Create exactly 5 multiple-choice quiz questions.
        Return only valid JSON. Do not include markdown or extra text.
        Use this exact format:
        {
          "questions": [
            {
              "question": "Question text",
              "options": ["Option A", "Option B", "Option C", "Option D"],
              "answer": 0,
              "explanation": "Short explanation"
            }
          ]
        }
        The answer must be the zero-based index of the correct option.
        Every question must have exactly 4 options and exactly one correct answer.
      `,
      input: `Subject: ${subject}
Difficulty: ${difficulty}`,
    });

    const output = response.output_text
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "");

    const parsed = JSON.parse(output) as {
      questions?: GeneratedQuestion[];
    };

    if (
      !Array.isArray(parsed.questions) ||
      parsed.questions.length !== 5 ||
      parsed.questions.some(
        (item) =>
          typeof item.question !== "string" ||
          !Array.isArray(item.options) ||
          item.options.length !== 4 ||
          !item.options.every((option) => typeof option === "string") ||
          !Number.isInteger(item.answer) ||
          item.answer < 0 ||
          item.answer > 3 ||
          typeof item.explanation !== "string"
      )
    ) {
      throw new Error("The AI returned quiz questions in an unexpected format.");
    }

    return NextResponse.json({
      success: true,
      quiz: parsed.questions.map((item) => ({
        ...item,
        subject,
        difficulty,
      })),
    });
  } catch (error) {
    console.error("EDU2SKILL QUIZ API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Could not generate the quiz. Please try again.",
      },
      { status: 500 }
    );
  }
}