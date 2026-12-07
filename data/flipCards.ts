// data/flipCards.ts
// Each card cites source IDs from data/sources.ts. Show them as small
// “Source: S1” links on the back of the card so every claim is traceable.

export interface FlipCardData {
  id: string;
  front: string; // the misconception
  back: string; // the reality
  sourceIds: string[]; // IDs from sources.ts
}

export const flipCards: FlipCardData[] = [
  {
    id: "math",
    front: "“Coding is for math geniuses.”",
    back: "In one lab study, numeracy explained only about 2% of how fast beginners learned Python. Problem-solving and language ability mattered much more.",
    sourceIds: ["S1"],
  },
  {
    id: "alone",
    front: "“Coders work alone in the dark.”",
    back: "GitHub counts 180 million+ developers and 1.12 billion contributions in a year. And most developers say they would still ask a person for help when they don’t trust AI’s answer.",
    sourceIds: ["S2", "S4"],
  },
  {
    id: "kid",
    front: "“You had to start as a kid.”",
    back: "Harvard says about two-thirds of its on-campus intro students had never taken a computer science course before.",
    sourceIds: ["S12", "S12b"],
  },
  {
    id: "expensive",
    front: "“You need expensive stuff.”",
    back: "Harvard’s CS50x and freeCodeCamp are free. You need a computer and an internet connection.",
    sourceIds: ["S12", "S13"],
  },
  {
    id: "ai",
    front: "“AI will just do it for me.”",
    back: "More developers distrust AI’s accuracy (46%) than trust it (33%), and 66% are frustrated by answers that are “almost right, but not quite.”",
    sourceIds: ["S4"],
  },
  {
    id: "hobbies",
    front: "“Coding only matters for tech jobs.”",
    back: "People build tools for their hobbies: stat trackers, quizzes, planners, scoreboards. Any interest can become a project.",
    sourceIds: [],
  },
];
