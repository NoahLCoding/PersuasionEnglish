// data/interview.ts
// Put your audio file at public/media/interview.mp3 (or change audioSrc).
//
// IMPORTANT: replace every [bracketed placeholder] with the EXACT words from your
// recording. Do not paraphrase or invent quotes, and keep the consent note only if
// your teacher actually agreed to be recorded and quoted.
//
// `start` is the time in seconds where that line begins in the audio. It powers the
// highlight and click-to-jump. Listen to the clip and note the times. If you skip
// `start`, the transcript still shows, it just won’t follow along.

export type Speaker = "interviewer" | "guest";

export interface Cue {
  speaker: Speaker;
  text: string;
  start?: number; // seconds, ascending order
}

export interface InterviewData {
  title: string;
  InterviewerName: string;
  guestName: string;
  guestRole: string;
  date: string;
  audioSrc: string;
  consentNote?: string;
  cues: Cue[];
}

export const interview: InterviewData = {
  title: "Interview with my Dr. Miller, my computer science teacher",
  InterviewerName: "Noah",
  guestName: "Dr. Miller",
  guestRole: "Computer science teacher",
  date: "[December 3rd, 2026]",
  audioSrc: "/media/interview.mp3",
  cues: [
    {
      speaker: "interviewer",
      start: 10,
      text: "How did you get into coding, and what was your first project?",
    },
    {
      speaker: "guest",
      start: 14,
      text: "I don’t totally remember what my first project was. I know I grew up around computers and liked computers, and we had Macs when I was growing up. This is sort of programming, but there was a game I used to play. It was a role-playing game, and I think it was called Realms, if I remember correctly. It was a game where you could modify the maps and make your own scenarios and things like that. So that kind of started me down the road in coding.",
    },
    {
      speaker: "interviewer",
      start: 47,
      text: "What do beginners most often believe about coding that turns out to be wrong?",
    },
    {
      speaker: "guest",
      start: 52,
      text: "I think people think it’s harder than it actually is. Especially now with AI, you can get something built pretty quickly, even without a lot of programming knowledge. That knowledge is still incredibly helpful if you’re trying to build bigger things. But the barrier to entry is much, much lower than it used to be.",
    },
    {
      speaker: "interviewer",
      start: 72,
      text: "Have you ever had a student who thought coding wasn’t for them and changed their mind?",
    },
    {
      speaker: "guest",
      start: 81,
      // CHECK THE AUDIO at 1:21 to 1:41. The auto-transcript says she “wouldn’t” study
      // computer science in college, which doesn’t fit the story. Fix the bracketed part.
      text: "I used to teach at Yorkville High School, and there was a girl who only took our intro programming class because a friend of hers was taking it. She ended up liking it and took AP Computer Science and a couple other computer classes, and she [CHECK AUDIO: would / wouldn’t] study computer science in college. Her thoughts in high school were that she wanted to do something with languages. She was really into foreign languages. What she ended up doing was she combined that love of languages with computer science and ended up working at Duolingo. So that was a cool path to watch her follow.",
    },
    {
      speaker: "interviewer",
      start: 124,
      text: "How would you describe the culture in programming in general? Collaborative, competitive, or both?",
    },
    {
      speaker: "guest",
      start: 132,
      text: "It has to be collaborative. There are programming competitions and things out there, but that’s not what programming and computer science are about. You need to be working with other people and communicating. We do a lot of that in software engineering, but you have to be collaborative.",
    },
    {
      speaker: "interviewer",
      start: 150,
      text: "Do you think understanding code matters more or less now that AI can write it? Why?",
    },
    {
      speaker: "guest",
      start: 157,
      text: "In terms of understanding the code, it maybe matters a little bit less. But it’s still important, knowing what code is capable of and knowing security issues and things like that. A lot of software engineers now, the process is you have AI agents write the code, you do a little once-over of it, and then you submit a pull request that AI then approves or denies. So humans are still there in the loop, doing a lot of the thinking and directing the AI, but understanding the code itself isn’t as important as it used to be. Still important, but not as important as it used to be.",
    },
    {
      speaker: "interviewer",
      start: 208,
      text: "How do you respond to people who avoid AI when programming? Do you think it’s just environmental reasons, or that they want to learn the traditional way? Or do you think people should avoid AI when they’re programming now?",
    },
    {
      speaker: "guest",
      start: 226,
      text: "I don’t think they should avoid it once they get to higher levels. Early on, I think it’s best to learn it without AI, because then you will have a conceptual idea of what you can do and how things work before you get into using AI. If you just build something with AI from scratch, you’ll get something up and running, but there might be things going on in the background that you don’t realize. There might be questions you didn’t ask the AI that you would have asked if you had a better understanding. So there are reasons to avoid AI. Again, I don’t think you should use it when you’re first starting out. But I think if you get into the industry avoiding it, you’re kind of putting yourself at a disadvantage.",
    },
    {
      speaker: "interviewer",
      start: 273,
      text: "Last question. When people say coding isn’t for them, is there a way to apply it that they wouldn’t think of? Like your student, is there another way they could use it instead of going all in, just learning a little bit?",
    },
    {
      speaker: "guest",
      start: 295,
      text: "Yeah, because computer science applies to everything. Technology’s everywhere in every field. So at least get a little understanding of it. If you want to build your own things using AI, you at least have a little bit of a background and will be able to better use AI to build things.",
    },
  ],
};
