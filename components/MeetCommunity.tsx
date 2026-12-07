// components/MeetCommunity.tsx
import Image from "next/image";
import { communityBlocks } from "../data/community";
import discordImage from "../data/discord.webp";
import buildingImage from "../data/building.webp";

export default function MeetCommunity({
  tone = "white",
}: {
  tone?: "white" | "gray" | "blue";
}) {
  return (
    <section id="community" className={`section section--${tone}`}>
      <div className="container">
        <h2 className="h-section">Who Are These People?</h2>
        <p className="lede">
          A quick look inside the coding community.
        </p>

        <div className="community__grid">
          {communityBlocks.map((b) => {
            const imageSrc =
              b.id === "values"
                ? "/media/community.webp"
                : b.id === "talk"
                  ? discordImage
                  : buildingImage;
            const imageAlt =
              b.id === "values"
                ? "The coding community"
                : b.id === "talk"
                  ? "Discord"
                  : "A group of people collaborating on code";
            const visual = (
              <div className={`cblock__visual cblock__visual--${b.id}`}>
                <Image
                  className="cblock__visual-image"
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 820px) 30vw, 20vw"
                />
              </div>
            );

            return (
              <div key={b.id} className={`community__row community__row--${b.id}`}>
                {b.id === "talk" ? visual : null}
                <article className={`cblock cblock--${b.id}`}>
                  <div className="cblock__content">
                    <h3 className="cblock__title">{b.title}</h3>
                    <p className="cblock__summary">{b.summary}</p>

                    <ul className="cblock__items">
                      {b.items.map((item) => (
                        <li key={item.name}>
                          <strong>{item.name}</strong>
                        </li>
                      ))}
                    </ul>

                    {b.quote ? (
                      <blockquote className="cquote">
                        <p>“{b.quote.text}”</p>
                        <footer>{b.quote.attribution}</footer>
                      </blockquote>
                    ) : null}
                  </div>
                </article>
                {b.id !== "talk" ? visual : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
