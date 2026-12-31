// Pássaros da identidade visual, em silhueta única (currentColor).
// Nos que pousam, os pés ficam na base do viewBox, para encostar em bordas e textos.
const PERCHED = "M60 17 52 13.5C50 7 44 4 39 6 34 8 31 13 27 18 22 24 14 31 3 40L7 44C15 40 20 38.5 25 39 34 44 46 40 50 30 52.5 25 52 22 52.5 20Z";
const PERCHED_DETAILS = "M45 12.8a1.6 1.6 0 1 0 3.2 0 1.6 1.6 0 1 0-3.2 0ZM42 21C38 31 28 35.5 17 35 28 33 36 29 42 21Z";

const birds = {
  pousado: {
    viewBox: "0 0 64 50",
    body: PERCHED + PERCHED_DETAILS,
    legs: "M34 41 33 50M40 40 39.5 50",
  },
  cantor: {
    viewBox: "3 6 55 49",
    body: "M53 8 45.5 13C41 8.5 33 8.5 28.5 13.5 23 19 20 25 16 31L4 37 7.5 41 17 40C21 47 29 50 37 48 46 45.5 51 37 49.5 28 49 24.5 48.5 22 48.5 20L57 15.5 49.5 14.500ZM38 17a1.7 1.7 0 1 0 3.4 0 1.7 1.7 0 1 0-3.4 0ZM36 26C37 35 30 40 20 37.5 28 37 33 33 36 26Z",
    legs: "M31 48 30.5 55M38 47.5 38 55",
  },
  "beija-flor": {
    viewBox: "8 2 56 56",
    body: "M62 17 47 19.500C45 15 39 14 36 18 33 22 32 27 28 33 24 39 18 45 10 52L15 52 14 57C22 52 28 47 34 43 42 38 46 31 46.5 23.500ZM40.3 20a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM35 25C27 22 17 14 11 3 9 15 13 28 29 33ZM33 20C29 15 27 9 27 3 33 7 36 11 37 15.500Z",
    legs: "",
  },
};

export function Bird({ kind, className = "" }: { kind: keyof typeof birds; className?: string }) {
  const bird = birds[kind];
  return (
    <svg className={`bird ${className}`} viewBox={bird.viewBox} fill="currentColor" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d={bird.body} />
      {bird.legs && <path d={bird.legs} fill="none" stroke="currentColor" strokeWidth="1.8" />}
    </svg>
  );
}

/** Logo: casal de pássaros no mesmo galho. */
export function BirdLogo() {
  return (
    <svg className="bird-logo" viewBox="0 16 64 32" fill="currentColor" aria-hidden="true" focusable="false">
      <g transform="translate(-1 14) scale(.58)">
        <path fillRule="evenodd" d={PERCHED + PERCHED_DETAILS} />
        <path d="M34 41 33 52M40 40 39.5 52" stroke="currentColor" strokeWidth="3" />
      </g>
      <g transform="translate(64.5 19.5) scale(-.48 .48)">
        <path fillRule="evenodd" d={PERCHED + PERCHED_DETAILS} />
        <path d="M34 41 33 52M40 40 39.5 52" stroke="currentColor" strokeWidth="3.4" />
      </g>
      <path d="M3 45C20 43 42 43 61 46" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
