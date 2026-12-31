"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * ─── EDIT THIS PART ────────────────────────────────────────────────
 * Put her name, your name, and anything personal you want to say.
 * Everything on the page updates automatically from here.
 * Optional: drop a photo of the two of you at public/us.jpg
 * and it appears in a little polaroid frame at the end.
 * ────────────────────────────────────────────────────────────────────
 */
const HER_NAME = "MOTO"; // e.g. "Priya"
const YOUR_NAME = "Me"; // e.g. "Nish"
const OPENING_LINE = "I owe you an apology, and I know I messed up.";

const LETTER = [
  "I've been thinking about you all day.",
  "Not in the casual way — in the 'I keep replaying it and wincing' way.",
  "You didn't deserve that, and you deserve better than a lazy sorry.",
  "So I built you this little corner of the internet instead.",
  "Because words in a chat feel too small for how I actually feel about you.",
  "You are my favourite person. My calmest place. My loudest laugh.",
  "I'm sorry. Truly, properly sorry.",
  "And when you're ready, I'd like to make it up to you — dinner's on me, opinions are on you.",
];

const REASONS = [
  { emoji: "☀️", text: "You make ordinary days feel like plans I looked forward to all week." },
  { emoji: "🧠", text: "You're the smartest person I know, and you don't even try." },
  { emoji: "😂", text: "Nobody makes me laugh like you do — especially at things only we find funny." },
  { emoji: "🫶", text: "You care about people in a way that makes me want to be better." },
  { emoji: "🏠", text: "Anywhere with you in it feels like home." },
  { emoji: "✨", text: "You're the best thing that ever happened to my average life." },
];

const PROMISES = [
  "I promise to listen before I defend.",
  "I promise to say sorry out loud, not just in my head.",
  "I promise to keep choosing you, especially on the hard days.",
];

const PS_LINE = "P.S. You looked really pretty today, for the record.";
const PHOTO_CAPTION = "us, being perfect";

const NO_LABELS = ["No", "Hmm…", "Sure?", "Really?", "Reconsider", "You're stubborn ❤", "Okay, fine, I forgive you"];

const AMBIENT = ["❤️", "💖", "💕", "🌸", "✨", "💗"];
/* ──────────────── end of the editable part ──────────────── */

/* Deterministic decorations, so server and client render identically. */
const AMBIENT_HEARTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: (i * 61) % 100,
  delay: (i % 7) * 1.3,
  duration: 14 + (i % 5) * 2.5,
  size: 14 + (i % 6) * 3,
  emoji: AMBIENT[i % AMBIENT.length],
}));

const SPARKLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  delay: (i % 6) * 0.8,
}));

const DATE_STRING = new Date().toLocaleDateString(undefined, {
  year: "numeric",
  month: "long",
  day: "numeric",
});

type Stage = "hero" | "letter" | "finale";

type Burst = {
  id: number;
  particles: { dx: string; dy: string; delay: string; emoji: string }[];
};

export default function Home() {
  const [stage, setStage] = useState<Stage>("hero");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [typedLines, setTypedLines] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [noAttempt, setNoAttempt] = useState(0);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [forgiven, setForgiven] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [photoBroken, setPhotoBroken] = useState(false);
  const paperRef = useRef<HTMLDivElement | null>(null);

  // Typewriter for the letter.
  useEffect(() => {
    if (stage !== "letter" || typedLines >= LETTER.length) return;
    const line = LETTER[typedLines];
    if (typedChars < line.length) {
      const t = setTimeout(() => setTypedChars((c) => c + 1), 26);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setTypedLines((l) => l + 1);
      setTypedChars(0);
    }, 420);
    return () => clearTimeout(t);
  }, [stage, typedLines, typedChars]);

  // Keep the newest typed line in view.
  useEffect(() => {
    paperRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [typedLines]);

  const burst = useCallback(() => {
    const id = Date.now();
    const particles = Array.from({ length: 24 }, (_, i) => ({
      dx: `${(Math.random() - 0.5) * 100}vw`,
      dy: `${(Math.random() - 0.9) * 90}vh`,
      delay: `${i * 0.03}s`,
      emoji: AMBIENT[i % AMBIENT.length],
    }));
    setBursts((b) => [...b, { id, particles }]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 2600);
  }, []);

  const openEnvelope = () => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);
    setTimeout(() => setStage("letter"), 900);
  };

  const handleYes = () => {
    setForgiven(true);
    burst();
  };

  const handleNo = () => {
    const next = Math.min(noAttempt + 1, NO_LABELS.length - 1);
    setNoAttempt(next);
    setNoPos({ x: (Math.random() - 0.5) * 260, y: (Math.random() - 0.5) * 120 });
    if (next === NO_LABELS.length - 1) {
      setForgiven(true);
      burst();
    }
  };

  return (
    <main className="relative min-h-dvh overflow-hidden bg-gradient-to-b from-rose-100 via-pink-50 to-amber-50 text-rose-950">
      {/* glow blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-rose-300/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-fuchsia-200/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-amber-200/50 blur-3xl" />

      {/* twinkles */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        {SPARKLES.map((s) => (
          <span
            key={s.id}
            className="absolute text-xs text-white"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              animation: `twinkle 3.5s ease-in-out ${s.delay}s infinite`,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      {/* ambient hearts */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        {AMBIENT_HEARTS.map((h) => (
          <span
            key={h.id}
            className="absolute bottom-[-6vh] select-none"
            style={{
              left: `${h.left}%`,
              fontSize: h.size,
              animation: `float-up ${h.duration}s linear ${h.delay}s infinite`,
            }}
          >
            {h.emoji}
          </span>
        ))}
      </div>

      {/* celebration bursts */}
      {bursts.map((b) => (
        <div key={b.id} aria-hidden className="pointer-events-none fixed inset-0">
          {b.particles.map((p, i) => (
            <span
              key={i}
              className="absolute top-1/2 left-1/2 select-none text-3xl"
              style={{
                animation: `burst-out 2.4s ease-out ${p.delay}`,
                ["--dx" as string]: p.dx,
                ["--dy" as string]: p.dy,
              }}
            >
              {p.emoji}
            </span>
          ))}
        </div>
      ))}

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-2xl flex-col items-center px-6 py-16 text-center">
        {stage === "hero" && (
          <section className="animate-pop-in flex flex-1 flex-col items-center justify-center gap-8">
            <p className="text-sm font-semibold tracking-[0.35em] text-rose-500 uppercase">
              A special delivery for
            </p>
            <h1 className="shimmer-text text-4xl font-bold tracking-tight sm:text-6xl">{HER_NAME}</h1>
            <p className="max-w-md text-lg text-rose-800/80">{OPENING_LINE}</p>

            <button
              type="button"
              onClick={openEnvelope}
              aria-label="Open the envelope"
              className={`envelope ${envelopeOpen ? "open" : ""}`}
            >
              <span className="env-back" />
              <span className="env-letter">
                <span className="font-script text-2xl text-rose-700">for you ❤️</span>
              </span>
              <span className="env-front-left" />
              <span className="env-front-right" />
              <span className="env-front-bottom" />
              <span className="env-flap" />
              <span className="env-seal">❤️</span>
            </button>

            <p className="text-sm text-rose-800/60">(tap the envelope — it&apos;s addressed to you)</p>
          </section>
        )}

        {stage === "letter" && (
          <section className="flex flex-1 flex-col items-center gap-10 py-4">
            <div ref={paperRef} className="paper animate-pop-in w-full rounded-2xl border border-amber-200/80 p-8 text-left sm:p-10">
              <p className="font-script mb-6 text-3xl text-rose-700">Dear {HER_NAME},</p>
              <div className="space-y-4 text-lg leading-relaxed">
                {LETTER.slice(0, typedLines).map((line) => (
                  <p key={line}>{line}</p>
                ))}
                {typedLines < LETTER.length && (
                  <p>
                    {LETTER[typedLines].slice(0, typedChars)}
                    <span className="animate-pulse">|</span>
                  </p>
                )}
              </div>
              {typedLines >= LETTER.length && (
                <div className="animate-pop-in mt-8 flex items-end justify-between">
                  <p className="font-script text-2xl text-rose-700">{PS_LINE}</p>
                  <p className="text-right">
                    <span className="block text-sm text-rose-800/70">Yours, and only yours,</span>
                    <span className="font-script text-3xl text-rose-700">{YOUR_NAME} ❤️</span>
                  </p>
                </div>
              )}
            </div>

            {typedLines >= LETTER.length && (
              <>
                <h2 className="animate-pop-in text-2xl font-bold sm:text-3xl">
                  And in case you forgot — a few reasons you&apos;re wonderful:
                </h2>
                <ul className="grid w-full gap-3 sm:grid-cols-2">
                  {REASONS.map((r, i) => (
                    <li
                      key={r.text}
                      className="animate-pop-in rounded-2xl border border-rose-200 bg-white/70 p-4 text-left shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-lg"
                      style={{ animationDelay: `${i * 120}ms` }}
                    >
                      <span className="mr-2 text-xl">{r.emoji}</span>
                      {r.text}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setStage("finale")}
                  className="rounded-full bg-rose-600 px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-rose-600/30 transition hover:scale-105 hover:bg-rose-500"
                >
                  One last thing →
                </button>
              </>
            )}
          </section>
        )}

        {stage === "finale" && (
          <section className="animate-pop-in flex flex-1 flex-col items-center justify-center gap-8">
            {/* certificate */}
            <div className="w-full rounded-3xl border-4 border-double border-rose-300 bg-white/85 p-8 shadow-xl backdrop-blur-sm sm:p-10">
              <p className="text-xs font-semibold tracking-[0.3em] text-rose-500 uppercase">
                Official document · non-negotiable
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Certificate of Sincere Apology</h2>
              <p className="mt-4 text-lg text-rose-800/80">
                This certifies that <strong>{YOUR_NAME}</strong> hereby apologises, unreservedly and
                with snacks pending, to <strong>{HER_NAME}</strong>.
              </p>
              <ul className="mt-6 space-y-3 text-left">
                {PROMISES.map((p, i) => (
                  <li
                    key={p}
                    className="animate-pop-in flex items-start gap-3 rounded-xl bg-rose-50 p-3"
                    style={{ animationDelay: `${i * 150}ms` }}
                  >
                    <span className="animate-heartbeat text-xl">❤️</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-end justify-between gap-4">
                <div className="text-left text-sm text-rose-800/70">
                  Issued on {DATE_STRING}
                  <br />
                  Validity: forever
                </div>
                <div className="text-right">
                  <span className="font-script block text-3xl text-rose-700">{YOUR_NAME}</span>
                  <span className="mt-1 block border-t border-rose-300 pt-1 text-xs text-rose-800/70">
                    signed under duress of love
                  </span>
                </div>
              </div>
            </div>

            {/* optional polaroid photo */}
            {!photoBroken && (
              <figure className="animate-pop-in rotate-[-3deg] rounded-sm bg-white p-3 pb-5 shadow-lg transition hover:rotate-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/us.jpg"
                  alt="The two of us"
                  className="h-48 w-48 rounded-sm object-cover"
                  onError={() => setPhotoBroken(true)}
                />
                <figcaption className="font-script mt-3 text-center text-lg text-rose-700">{PHOTO_CAPTION}</figcaption>
              </figure>
            )}

            {!forgiven ? (
              <div className="relative flex h-40 w-full items-center justify-center gap-6">
                <button
                  onClick={handleYes}
                  className="rounded-full bg-emerald-500 px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400"
                  style={{ fontSize: `${1.125 + noAttempt * 0.12}rem` }}
                >
                  Yes, I forgive you 💚
                </button>
                <button
                  onMouseEnter={handleNo}
                  onClick={handleNo}
                  className="absolute rounded-full border border-rose-300 bg-white/80 px-6 py-3 font-semibold text-rose-900/70 shadow"
                  style={{
                    transform: noPos ? `translate(${noPos.x}px, ${noPos.y}px)` : undefined,
                    opacity: 1 - noAttempt * 0.12,
                    transition: "transform 0.25s ease, opacity 0.25s ease",
                  }}
                >
                  {NO_LABELS[noAttempt]}
                </button>
              </div>
            ) : (
              <div className="animate-pop-in space-y-4">
                <p className="text-2xl font-semibold">Best decision you&apos;ve made all day 💐</p>
                <p className="max-w-md text-lg text-rose-800/80">
                  Thank you, {HER_NAME}. I promise to do better — and to keep earning that yes.
                  Dinner&apos;s on me this weekend, no excuses accepted.
                </p>
                <p className="animate-heartbeat text-4xl">❤️</p>
              </div>
            )}

            <p className="font-script text-lg text-rose-800/60">
              built with too much love and a little panic — {YOUR_NAME}
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
