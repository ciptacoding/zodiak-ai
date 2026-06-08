import { useMemo, useState } from "react";
import { ELEMENT_GLYPH, signForDate, type ZodiacSign } from "./zodiac";
import { readingFor, todayISO } from "./horoscope";

export default function App() {
  const [birth, setBirth] = useState<string>("");
  const [submitted, setSubmitted] = useState<string | null>(null);

  const sign: ZodiacSign | null = useMemo(() => {
    if (!submitted) return null;
    const [, m, d] = submitted.split("-").map(Number);
    return signForDate(m, d);
  }, [submitted]);

  const today = todayISO();
  const reading = useMemo(
    () => (sign ? readingFor(sign, today) : null),
    [sign, today]
  );

  return (
    <div className="app">
      <Starfield />
      <header className="hero">
        <h1 className="logo">
          Zodiak<span className="logo-ai">AI</span>
        </h1>
        <p className="tagline">Find your sign. Read the stars. Every day.</p>
      </header>

      <main className="container">
        <form
          className="picker card"
          onSubmit={(e) => {
            e.preventDefault();
            if (birth) setSubmitted(birth);
          }}
        >
          <label htmlFor="birth">Your birth date</label>
          <div className="picker-row">
            <input
              id="birth"
              type="date"
              value={birth}
              max={today}
              onChange={(e) => setBirth(e.target.value)}
              required
            />
            <button type="submit" disabled={!birth}>
              Reveal ✦
            </button>
          </div>
          <p className="hint">
            Your birth date stays in your browser — nothing is sent anywhere.
          </p>
        </form>

        {sign && reading && (
          <section className="result">
            <SignCard sign={sign} />
            <ReadingCard sign={sign} reading={reading} />
          </section>
        )}
      </main>

      <footer className="footer">
        <span>Zodiak AI · rule-based readings, no servers, just stars ✦</span>
      </footer>
    </div>
  );
}

function SignCard({ sign }: { sign: ZodiacSign }) {
  return (
    <article className={`card sign-card element-${sign.element.toLowerCase()}`}>
      <div className="sign-glyph" aria-hidden>
        {sign.symbol}
      </div>
      <div className="sign-meta">
        <h2 className="sign-name">{sign.name}</h2>
        <div className="chips">
          <span className="chip">
            {ELEMENT_GLYPH[sign.element]} {sign.element}
          </span>
          <span className="chip">{sign.modality}</span>
          <span className="chip">Ruled by {sign.rulingPlanet}</span>
        </div>
        <p className="traits">
          {sign.traits.map((t) => (
            <span key={t} className="trait">
              {t}
            </span>
          ))}
        </p>
      </div>
    </article>
  );
}

function ReadingCard({
  sign,
  reading,
}: {
  sign: ZodiacSign;
  reading: ReturnType<typeof readingFor>;
}) {
  return (
    <article className="card reading-card">
      <header className="reading-head">
        <h3>Today’s Reading</h3>
        <span className="reading-date">{reading.dateLabel}</span>
      </header>

      <p className="overview">{reading.overview}</p>

      <div className="energy">
        <div className="energy-label">
          <span>Cosmic energy</span>
          <span>{reading.energy}%</span>
        </div>
        <div className="energy-bar">
          <div
            className="energy-fill"
            style={{ width: `${reading.energy}%` }}
          />
        </div>
      </div>

      <div className="sections">
        <Section icon="💞" title="Love" body={reading.love} />
        <Section icon="💼" title="Career" body={reading.career} />
        <Section icon="🌿" title="Wellness" body={reading.wellness} />
      </div>

      <div className="lucky">
        <Lucky label="Mood" value={reading.mood} />
        <Lucky label="Lucky number" value={String(reading.luckyNumber)} />
        <Lucky label="Lucky color" value={reading.luckyColor} />
      </div>

      <p className="reading-foot">
        A {sign.element.toLowerCase()} sign reading, written in the stars for{" "}
        {sign.name}.
      </p>
    </article>
  );
}

function Section({
  icon,
  title,
  body,
}: {
  icon: string;
  title: string;
  body: string;
}) {
  return (
    <div className="section">
      <h4>
        <span aria-hidden>{icon}</span> {title}
      </h4>
      <p>{body}</p>
    </div>
  );
}

function Lucky({ label, value }: { label: string; value: string }) {
  return (
    <div className="lucky-item">
      <span className="lucky-label">{label}</span>
      <span className="lucky-value">{value}</span>
    </div>
  );
}

function Starfield() {
  // Deterministic, decorative star positions (no randomness at render).
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => {
        const x = (i * 47) % 100;
        const y = (i * 83) % 100;
        const s = (i % 3) + 1;
        const delay = (i % 7) * 0.4;
        return { x, y, s, delay, key: i };
      }),
    []
  );
  return (
    <div className="starfield" aria-hidden>
      {stars.map((st) => (
        <span
          key={st.key}
          className="star"
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s,
            height: st.s,
            animationDelay: `${st.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
