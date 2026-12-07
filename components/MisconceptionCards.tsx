import CardCarousel from "./CardCarousel";
import FlipCard from "./FlipCard";
import SourceLine from "./SourceLine";
import { flipCards } from "@/data/flipCards";

export default function MisconceptionCards({
  tone = "white",
}: {
  tone?: "white" | "gray" | "blue";
}) {
  return (
    <section id="myths" className={`section section--${tone}`}>
      <div className="container">
        <h2 className="h-section">What Do People Get Wrong About Coding?</h2>
        <p className="lede">Click a card to flip it and see what the evidence says.</p>

        <CardCarousel label="Coding misconceptions" itemCount={flipCards.length}>
          {flipCards.map((card) => (
            <FlipCard
              key={card.id}
              frontTag="Myth"
              backTag="Reality"
              front={card.front}
              back={
                <>
                  <p className="flip__body">{card.back}</p>
                  <SourceLine ids={card.sourceIds} />
                </>
              }
            />
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}
