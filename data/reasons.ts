// data/reasons.ts
// The three reasons to join, each backed by evidence. This is the argument section,
// so keep the claims short and the proof specific.

export interface Proof {
  kind: "quote" | "story" | "fact";
  text: string; // for quotes, leave out quotation marks; the component adds them
  attribution?: string;
  sourceIds: string[];
}

export interface Reason {
  id: string;
  claim: string;
  ideas?: string[]; // project ideas shown as small tags
  proofs: Proof[];
}

export const reasons: Reason[] = [
  {
    id: "maker",
    claim: "You go from using technology to making it.",
    proofs: [
      {
        kind: "quote",
        text: "the barrier to entry is much, much lower than it used to be",
        attribution: "Dr. Miller, computer science teacher",
        sourceIds: ["S16"],
      },
      {
        kind: "fact",
        text: "Harvard says about two-thirds of its on-campus intro students had never taken a computer science course before.",
        sourceIds: ["S12b"],
      },
    ],
  },
  {
    id: "anything",
    claim: "It fits whatever you already care about.",
    ideas: [
      "A volleyball stat tracker",
      "A pickleball scoreboard",
      "A “who would win” calculator for fantasy fans",
      "A dinosaur quiz",
    ],
    proofs: [
      {
        kind: "story",
        text: "One of Dr. Miller’s former students only signed up for an intro programming class because a friend was taking it. She liked it, took more computer classes, and combined her love of foreign languages with computer science. She ended up working at Duolingo.",
        attribution: "As told by Dr. Miller",
        sourceIds: ["S16"],
      },
      {
        kind: "quote",
        text: "computer science applies to everything",
        attribution: "Dr. Miller, computer science teacher",
        sourceIds: ["S16"],
      },
    ],
  },
  {
    id: "together",
    claim: "You won’t be learning alone.",
    proofs: [
      {
        kind: "fact",
        text: "In a 2025 survey, 75% of developers said they would still ask another person when they don’t trust an AI answer.",
        sourceIds: ["S4"],
      },
      {
        kind: "fact",
        text: "freeCodeCamp, a nonprofit, runs a public forum with a code of conduct and volunteer moderators.",
        sourceIds: ["S13b"],
      },
    ],
  },
];
