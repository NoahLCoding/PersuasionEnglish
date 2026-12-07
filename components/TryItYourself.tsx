// components/TryItYourself.tsx
"use client";

import { useState } from "react";

// Nothing here runs user code. The editor feeds a sandboxed iframe (HTML and CSS only,
// scripts blocked), and the bug hunt is just clicking on lines. It works offline.

const STARTER = `<h1>My first page</h1>
<p>Change this text and watch the preview update.</p>
<button>Click me</button>

<style>
  body { font-family: sans-serif; padding: 16px; }
  h1 { color: black; }
  button { background: lightgray; border: 0; border-radius: 0; padding: 8px 16px; }
</style>`;

const CHALLENGES = [
  "Change the heading to your name.",
  "Change the heading color from black to skyblue.",
  "Make the button background lightblue.",
  "Add a new paragraph about something you love.",
];

interface BugPuzzle {
  title: string;
  code: string[];
  bugLine: number; // 1-based
  hint: string;
  explanation: string;
}

const BUGS: BugPuzzle[] = [
  {
    title: "The wrong average",
    code: [
      "function average(a, b) {",
      "  return a + b / 2;",
      "}",
      "console.log(average(4, 6)); // should print 5",
    ],
    bugLine: 2,
    hint: "It prints 7, not 5. Which part of line 2 happens first?",
    explanation:
      "Division happens before addition, so this computes 4 + (6 / 2) = 7. Adding parentheses fixes it: (a + b) / 2.",
  },
  {
    title: "Game point!! Wait...",
    code: [
      "let points = 0;",
      "points = points + 1;",
      "if (points = 2) {",
      '  console.log("Game point!");',
      "}",
    ],
    bugLine: 3,
    hint: "Points is only 1, yet “Game point!” prints. What does a single equals sign do?",
    explanation:
      "A single = assigns a value (it sets points to 2), so the condition is always true. Comparing uses ===: if (points === 2).",
  },
];

export default function TryItYourself({
  tone = "white",
}: {
  tone?: "white" | "gray" | "blue";
}) {
  const [mode, setMode] = useState<"edit" | "bug">("edit");
  const [code, setCode] = useState(STARTER);
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const puzzle = BUGS[puzzleIndex];
  const solved = revealed || picked === puzzle.bugLine;

  const nextPuzzle = () => {
    setPuzzleIndex((puzzleIndex + 1) % BUGS.length);
    setPicked(null);
    setRevealed(false);
  };

  return (
    <section id="try" className={`section section--${tone} section--try-it`}>
      <div className="container">
        <h2 className="h-section">Ready to Try It?</h2>
        <p className="lede">
          Edit the code, or play detective and find the bug.
        </p>

        <div className="lab">
          <div className="lab__modes" role="group" aria-label="Choose an activity">
            <button
              type="button"
              className="mode-btn"
              aria-pressed={mode === "edit"}
              onClick={() => setMode("edit")}
            >
              Edit a page
            </button>
            <button
              type="button"
              className="mode-btn"
              aria-pressed={mode === "bug"}
              onClick={() => setMode("bug")}
            >
              Find the bug
            </button>
          </div>

          {mode === "edit" ? (
            <>
              <div className="lab__edit">
                <div className="challenge-box">
                  <p className="challenge-box__title">
                    <strong>Challenges:</strong>
                  </p>
                  <ol className="challenges">
                    {CHALLENGES.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ol>
                </div>
                <div className="lab__grid">
                  <textarea
                    className="editor"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck={false}
                    aria-label="HTML and CSS editor"
                  />
                  <iframe
                    className="preview"
                    title="Live preview of your page"
                    srcDoc={code}
                    sandbox=""
                  />
                </div>
              </div>
              <div className="lab__actions">
                <button
                  type="button"
                  className="btn lab__reset"
                  onClick={() => setCode(STARTER)}
                >
                  Reset the code
                </button>
              </div>
            </>
          ) : (
            <>
              <p>
                <strong>
                  Puzzle {puzzleIndex + 1} of {BUGS.length}: {puzzle.title}.
                </strong>{" "}
                Click the line that contains the bug.
              </p>
              <div className="codeblock" role="group" aria-label="Code with one bug">
                {puzzle.code.map((line, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`code-line${picked === i + 1 ? " code-line--picked" : ""}`}
                    aria-pressed={picked === i + 1}
                    onClick={() => setPicked(i + 1)}
                  >
                    <span className="code-line__no">{i + 1}</span>
                    <span>{line}</span>
                  </button>
                ))}
              </div>

              <div role="status">
                {solved ? (
                  <p className="callout">
                    <strong>{picked === puzzle.bugLine ? "Found it." : "The bug is on line " + puzzle.bugLine + "."}</strong>{" "}
                    {puzzle.explanation}
                  </p>
                ) : picked !== null ? (
                  <p className="callout">
                    <strong>Not that line.</strong> {puzzle.hint}
                  </p>
                ) : null}
              </div>

              <div className="lab__actions">
                {!solved ? (
                  <button type="button" className="mode-btn" onClick={() => setRevealed(true)}>
                    Show me the answer
                  </button>
                ) : null}
                <button type="button" className="btn" onClick={nextPuzzle}>
                  Next puzzle
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
