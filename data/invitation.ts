// data/invitation.ts
// Starting points for the Invitation section. Open every link once before presenting.

export interface PathLink {
  name: string;
  detail: string;
  url: string;
}

export interface StartPath {
  id: string;
  title: string;
  subtitle: string;
  links: PathLink[];
}

export const startPaths: StartPath[] = [
  {
    id: "never",
    title: "I’ve never coded",
    subtitle: "Start with something easy.",
    links: [
      {
        name: "Scratch",
        detail: "Build with visual blocks.",
        url: "https://scratch.mit.edu/",
      },
      {
        name: "Hour of Code",
        detail: "An activity that takes about an hour.",
        url: "https://code.org/learn",
      },
    ],
  },
  {
    id: "course",
    title: "I’m ready for a course",
    subtitle: "Free and no experience needed.",
    links: [
      {
        name: "Harvard CS50x",
        detail: "A free introduction to computer science with no prerequisites from one of the best university in America.",
        url: "https://cs50.harvard.edu/x/",
      },
      {
        name: "freeCodeCamp",
        detail: "Free, step-by-step lessons from a nonprofit.",
        url: "https://www.freecodecamp.org/learn",
      },
    ],
  },
  {
    id: "people",
    title: "I want people to learn with",
    subtitle: "Join the community.",
    links: [
      {
        name: "First Contributions",
        detail: "Practice making your first pull request on GitHub.",
        url: "https://github.com/firstcontributions/first-contributions",
      },
      {
        name: "Major League Hacking",
        detail: "Student hackathons. Check age and eligibility for each event.",
        url: "https://www.mlh.io",
      },
      {
        name: "freeCodeCamp forum",
        detail: "Ask questions in a public forum with a code of conduct.",
        url: "https://forum.freecodecamp.org/",
      },
    ],
  },
];
