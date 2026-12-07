// app/page.tsx
import Hero from "@/components/Hero";
import MeetCommunity from "@/components/MeetCommunity";
import JargonDecoder from "@/components/JargonDecoder";
import TryItYourself from "@/components/TryItYourself";
import WhyJoin from "@/components/WhyJoin";
import InterviewClip from "@/components/InterviewClip";
import AIPanel from "@/components/AIPanel";
import Invitation from "@/components/Invitation";
import { interview } from "@/data/interview";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Hero />
      <MeetCommunity tone="white" />
      <TryItYourself tone="white" />
      <JargonDecoder tone="gray" />
      <WhyJoin tone="white" />
      <InterviewClip data={interview} tone="gray" />
      <AIPanel tone="white" />
      <Invitation />
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <Link href="/sources">See all sources</Link>
          <a href="#top">Back to the top</a>
        </div>
      </footer>
    </main>
  );
}
