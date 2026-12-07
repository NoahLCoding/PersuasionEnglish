// components/Hero.tsx

type Segment = { kind: "tag" | "text"; value: string };

// A tiny, real web page drawn as a decorative “code window”.
const CODE: Segment[][] = [
  [
    { kind: "tag", value: "<h1>" },
    { kind: "text", value: "Hello, world." },
    { kind: "tag", value: "</h1>" },
  ],
  [
    { kind: "tag", value: "<p>" },
    { kind: "text", value: "I built this page." },
    { kind: "tag", value: "</p>" },
  ],
  [
    { kind: "tag", value: "<button>" },
    { kind: "text", value: "Click me" },
    { kind: "tag", value: "</button>" },
  ],
];

export default function Hero() {
  return (
    <header id="top" className="section section--blue section--hero">
      <div className="container">
        <h1 className="h-display">
          <span className="hero__line">Stop Only Using Technology.</span>
          <span className="hero__line hero__line--second">
            Start Building It.
          </span>
        </h1>
        <div className="hero__cta-wrap">
          <a href="#try" className="btn hero__cta">
            Try it yourself
          </a>
        </div>
      </div>
    </header>
  );
}
