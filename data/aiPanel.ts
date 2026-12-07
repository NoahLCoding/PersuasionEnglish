// data/aiPanel.ts
// Content for the “What about AI?” section. Every fact points to a source ID
// in data/sources.ts. Check the ones marked “verify” against the original first.

export interface AiFact {
  label?: string; // short lead-in such as “Fair concern”
  text: string;
  sourceIds: string[];
  caveat?: string; // honest limit, shown in small text
}

export interface AiQuestion {
  id: string;
  question: string;
  answer: string; // one plain sentence
  facts: AiFact[];
  note?: string; // disclosure or limit shown in a box
}

export const aiQuestions: AiQuestion[] = [
  {
    id: "pointless",
    question: "Does AI make learning to code pointless?",
    answer:
      "AI can write code, but it can be wrong, so understanding code lets you catch its mistakes.",
    facts: [
      {
        text: "66% of developers say they are frustrated by AI answers that are almost right, but not quite.",
        sourceIds: ["S4"],
      },
      {
        text: "75% would still ask another person for help when they don’t trust AI’s answer.",
        sourceIds: ["S4"],
      },
    ],
  },
  {
    id: "learning",
    question: "Does using AI hurt learning?",
    answer: "In one small study, how people used AI made the difference.",
    facts: [
      {
        text: "In a randomized trial of 52 mostly junior engineers learning a new Python library, the group using AI assistance scored about 17 percentage points lower on a comprehension quiz, with the biggest gap in debugging.",
        sourceIds: ["S6", "S6b"],
      },
      {
        text: "Participants who asked for explanations or asked conceptual questions kept more of their learning.",
        sourceIds: ["S6"],
      },
    ],
  },
  {
    id: "environment",
    question: "What about the environment?",
    answer:
      "It’s a real concern. Some per-prompt numbers get exaggerated, but total demand is growing.",
    facts: [
      {
        label: "Fair concern",
        text: "The International Energy Agency reports that data-centre electricity use grew 17% in 2025, with AI-focused data centres up about 50%. It projects roughly 485 TWh in 2025 rising to about 950 TWh by 2030, around 3% of global electricity.",
        sourceIds: ["S8b"],
      },
      {
        label: "Context",
        text: "An earlier IEA report found data centres drive roughly one-tenth of global electricity demand growth to 2030, less than industrial motors, air conditioning or electric vehicles, but the impact is concentrated in a few places.",
        sourceIds: ["S8"],
      },
      {
        label: "Per prompt",
        text: "Google reported that its median Gemini text prompt used about 0.24 Wh of energy and roughly five drops of water.",
        sourceIds: ["S10"],
        caveat: "Company-reported and cited through a secondary source (verify). Treat it as one data point.",
      },
      {
        label: "Still being worked out",
        text: "A UN University report covered by the AP says data centres’ footprint rivals large countries and calls for standardized reporting. Companies mostly don’t publish AI-specific energy and water numbers, and rules are still being developed.",
        sourceIds: ["S9"],
      },
      {
        label: "Your choice",
        text: "You control how much you use AI, and coding doesn’t require it. Among developers who learned to code in the past year, documentation (68%), online resources (59%) and Stack Overflow (51%) were the most-used learning resources.",
        sourceIds: ["S4"],
      },
    ],
  },
];

