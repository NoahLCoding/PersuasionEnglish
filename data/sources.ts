// data/sources.ts
// Every claim on the site points to one of these IDs, and app/sources/page.tsx
// builds the Sources page from this list.
// needsVerification = true means "open the original and confirm before presenting."

export interface Source {
  id: string;
  title: string;
  publisher: string;
  year: number | string;
  url: string;
}

export const sources: Source[] = [
  {
    id: "S1",
    title:
      "Relating Natural Language Aptitude to Individual Differences in Learning Programming Languages",
    publisher: "Scientific Reports (Prat, Madhyastha, Mottarella, Kuo)",
    year: 2020,
    url: "https://link.springer.com/10.1038/s41598-020-60661-8",  
},
  {
    id: "S2",
    title: "Octoverse: A new developer joins GitHub every second as AI leads TypeScript to #1",
    publisher: "GitHub",
    year: 2025,
    url: "https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/",
  },
  {
    id: "S3",
    title: "What the fastest-growing tools reveal about how software is being built",
    publisher: "GitHub",
    year: 2025,
    url: "https://github.blog/developer-skills/github/what-the-fastest-growing-tools-reveal-about-how-software-is-being-built/",  },
  {
    id: "S3b",
    title: "What to expect for open source in 2026",
    publisher: "GitHub",
    year: 2026,
    url: "https://github.blog/open-source/what-to-expect-for-open-source-in-2026/",
  },
  {
    id: "S4",
    title: "Developers remain willing but reluctant to use AI: the 2025 Developer Survey results",
    publisher: "Stack Overflow",
    year: 2025,
    url: "https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here",
  },
  {
    id: "S5",
    title: "Occupational Outlook Handbook: Software Developers, Quality Assurance Analysts, and Testers",
    publisher: "U.S. Bureau of Labor Statistics",
    year: 2025,
    url: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
  },
  {
    id: "S5b",
    title: "Occupational Outlook Handbook: Computer Programmers",
    publisher: "U.S. Bureau of Labor Statistics",
    year: 2025,
    url: "https://www.bls.gov/ooh/computer-and-information-technology/computer-programmers.htm",
  },
  {
    id: "S6",
    title: "How AI assistance impacts the formation of coding skills",
    publisher: "Anthropic (Shen & Tamkin)",
    year: 2026,
    url: "https://www.anthropic.com/news/AI-assistance-coding-skills",
  },
  {
    id: "S6b",
    title: "How AI Impacts Skill Formation (full paper)",
    publisher: "arXiv 2601.20245",
    year: 2026,
    url: "https://www.arxiv.org/pdf/2601.20245",
  },
  {
    id: "S7",
    title: "Software Engineer Jobs: AI and the Missing First Rung",
    publisher: "MA Economics (summarizes Indeed Hiring Lab and other data)",
    year: 2026,
    url: "https://maseconomics.com/software-engineer-jobs-ai-era/",
  },
  {
    id: "S8",
    title: "Energy and AI: Executive summary",
    publisher: "International Energy Agency",
    year: 2025,
    url: "https://www.iea.org/reports/energy-and-ai/executive-summary",
  },
  {
    id: "S8b",
    title: "Key Questions on Energy and AI: Executive summary",
    publisher: "International Energy Agency",
    year: 2026,
    url: "https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary",
  },
  {
    id: "S9",
    title: "Energy, water use and pollution of AI and data centers rival most countries",
    publisher: "AP via PBS NewsHour (UN University report)",
    year: 2026,
    url: "https://www.pbs.org/newshour/science/energy-water-use-and-pollution-of-ai-and-data-centers-rival-most-countries",
  },
  {
    id: "S10",
    title: "How big is AI’s climate impact? Energy and CO₂ per AI query",
    publisher: "GoClimate",
    year: 2026,
    url: "https://www.goclimate.com/knowledge/how-big-is-ai-climate-impact",
  },
  {
    id: "S11",
    title: "Is AI as bad for the environment as people say it is?",
    publisher: "DEV Community (blog)",
    year: 2026,
    url: "https://dev.to/sebastian_chedal/is-ai-as-bad-for-the-environment-as-people-say-it-is-4hd3",
    
  },
  {
    id: "S12",
    title: "CS50x: Introduction to Computer Science",
    publisher: "Harvard University",
    year: 2026,
    url: "https://cs50.harvard.edu/x/",
  },
  {
    id: "S12b",
    title: "Nearly 5 million people have taken this online course (interview with David Malan)",
    publisher: "Fortune",
    year: 2026,
    url: "https://fortune.com/education/articles/nearly-5-million-people-have-taken-this-online-course-heres-how-it-can-kickstart-your-computer-science-career",
  },
  {
    id: "S13",
    title: "About freeCodeCamp",
    publisher: "freeCodeCamp",
    year: 2026,
    url: "https://www.freecodecamp.org/about/",
  },
  {
    id: "S13b",
    title: "The future of the freeCodeCamp forum",
    publisher: "freeCodeCamp",
    year: 2026,
    url: "https://www.freecodecamp.org/news/the-future-of-the-freecodecamp-forum",
  },
  {
    id: "S14",
    title: "First Contributions",
    publisher: "GitHub (open source project)",
    year: 2026,
    url: "https://github.com/firstcontributions/first-contributions",
  },
  {
    id: "S15",
    title: "Major League Hacking",
    publisher: "Major League Hacking",
    year: 2026,
    url: "https://www.mlh.io",
  },
  {
    id: "S16",
    title: "Personal interview with Dr. Miller, computer science teacher",
    publisher: "Interview with Dr. Miller",
    year: 2026,
    url: "/#voices",
  },
];

export const getSource = (id: string): Source | undefined =>
  sources.find((s) => s.id === id);
