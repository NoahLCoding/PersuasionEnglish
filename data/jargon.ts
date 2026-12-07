// data/jargon.ts
// Plain-English definitions for the jargon decoder.
// Keep category: "ai" terms to a few so coding stays the focus.

export interface JargonTerm {
  term: string;
  definition: string;
  example?: string; // optional “in a sentence” line
  category: "coding" | "community" | "ai";
  image?: string;
}

export const jargon: JargonTerm[] = [
  {
    term: "API",
    definition:
      "A set of rules that lets one program ask another program for something, like a waiter carrying orders between you and the kitchen.",
    example: "A weather app uses an API to ask a weather service for today’s forecast.",
    category: "coding",
    image: "/media/API.webp",
  },
  {
    term: "Git",
    definition:
      "A tool that saves every version of your project so you can undo mistakes and work with other people.",
    example: "I broke my game, so I used Git to go back to yesterday’s version.",
    category: "coding",
    image: "/media/git_branch.webp",
  },
  {
    term: "GitHub",
    definition:
      "A website for storing and sharing Git projects. Git and GitHub are not the same thing: Git is the tool, GitHub is the place.",
    category: "coding",
    image: "/media/github.webp",
  },
  {
    term: "Repository (repo)",
    definition: "A project folder that Git keeps track of.",
    category: "coding",
    image: "/media/repositories.webp",
  },
  {
    term: "Commit",
    definition: "A saved snapshot of your work with a short note about what changed.",
    example: "Commit message: “Fix score counter.”",
    category: "coding",
    image: "/media/commit.webp",
  },
  {
    term: "Pull request",
    definition:
      "A proposal that says “here’s my change, please review it and add it to the project.”",
    category: "community",
  },
  {
    term: "Open source",
    definition:
      "Code shared publicly so anyone can use it, study it, and improve it under a license.",
    category: "community",
    image: "/media/open-source.webp",
  },
  {
    term: "Documentation (docs)",
    definition:
      "The written instructions for how a tool or language works. Reading the docs before asking for help is better.",
    category: "community",
    image: "/media/Source-code-documentation.webp",
  },
  {
    term: "Debugging",
    definition: "Finding and fixing mistakes (bugs) in code.",
    example: "It took an hour of debugging to find one missing comma.",
    category: "coding",
    image: "/media/debugging.webp",
  },
  {
    term: "Spaghetti code",
    definition: "Tangled code that is hard to follow or change.",
    category: "coding",
    image: "/media/spaghetti.webp",
  },
  {
    term: "Shipping",
    definition: "Releasing your work so real people can use it.",
    example: "We shipped the app on Friday.",
    category: "community",
  },
  {
    term: "Hackathon",
    definition:
      "A timed event, often 24 to 48 hours, where teams build projects together.",
    category: "community",
    image: "/media/hackathon.webp",
  },
  {
    term: "LLM (large language model)",
    definition:
      "The kind of AI behind many chatbots. It is trained on huge amounts of text to predict and generate language.",
    category: "ai",
    image: "/media/llm.webp",
  },
  {
    term: "Hallucination",
    definition:
      "When an AI states something false with confidence, including code that looks right but doesn’t work.",
    example: "The AI invented a function that doesn’t exist.",
    category: "ai",
  },
  {
    term: "Token limit",
    definition: "How much text an LLM can read and write at once.",
    category: "ai",
  },
];