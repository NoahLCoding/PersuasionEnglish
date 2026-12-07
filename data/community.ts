// data/community.ts
// Content for the “Meet the community” section. This is your discourse-community
// evidence: shared values, how members communicate, unwritten rules, and how
// newcomers earn their place.

export interface CommunityItem {
  name: string;
}

export interface CommunityQuote {
  text: string; // no quotation marks; the component adds them
  attribution: string;
}

export interface CommunityBlock {
  id: string;
  title: string;
  summary: string;
  items: CommunityItem[];
  quote?: CommunityQuote;
}

export const communityBlocks: CommunityBlock[] = [
  {
    id: "values",
    title: "Building things, together",
    summary:
      "These are the few values that show up in every situtation.",
    items: [
      {
        name: "Collaboration",
      },
      {
        name: "Learning",
      },
      {
        name: "Efficiency and innovation",
      },
    ],
    quote: {
      text: "It has to be collaborative.",
      attribution: "Dr. Miller, computer science teacher",
    },
  },
  {
    id: "talk",
    title: "Where we talk",
    summary:
      "Most of the talking happens online.",
    items: [
      {
        name: "Discord and Slack",
      },
      {
        name: "Stack Overflow",
      },
      {
        name: "GitHub issues and pull requests",
      },
      {
        name: "Forums",
      },
    ],
  },
  {
    id: "earn",
    title: "By building and helping",
    summary: "Members earn respect through what they make and how they help.",
    items: [
      { name: "Build your own projects" },
      { name: "Help others" },
      {
        name: "Join a hackathon",
      },
    ],
  },
];
