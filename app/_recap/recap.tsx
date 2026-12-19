"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { Spark } from "./cover";
import { ShareStory } from "./share-story";
import { useChapters } from "./use-chapters";
import { reflections } from "./sample";
const chapters = [
  "Cover",
  "Work",
  "Momentum",
  "Turning point",
  "Outside work",
  "Next year",
];

export function Recap({
  cover,
  work,
  gallery,
}: {
  cover: ReactNode;
  work: ReactNode;
  gallery: ReactNode;
}) {
  const { main, active, go } = useChapters();
  const [revised, setRevised] = useState(false);
  const { headline, plan, action } = revised
    ? reflections.corrected
    : reflections.original;
  return (
    <>
      <header>
        <button className="brand" onClick={() => go(0)}>
          <Spark /> 2026 in Review
        </button>
        <nav aria-label="Chapters">
          <span>{chapters[active]}</span>
          {chapters.map((name, i) => (
            <button
              key={name}
              aria-label={name}
              title={name}
              aria-current={active === i ? "step" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </nav>
        <div className="recap-actions">
          <Link href="/login" prefetch={false}>
            My account
          </Link>
          <ShareStory plan={plan} />
        </div>
      </header>
      <main ref={main}>
        <section className="cover">
          {cover}
          <button className="hint" onClick={() => go(1)}>
            <kbd>
              <ArrowUp size={15} />
            </kbd>
            <kbd>
              <ArrowDown size={15} />
            </kbd>
            <span>Use your arrow keys</span>
            <span>Swipe up to explore</span>
          </button>
        </section>
        {work}
        <section className="chapter">
          <article>
            <strong>Turning point</strong>
            <h2>{headline}</h2>
            <div className="columns">
              <p>
                Meetings rose from 11 hours in August to 18 in September. That
                alone doesn&apos;t prove what drained you.
              </p>
              <p>
                Sep 12 / “Wiped after the late handoff.”
                <br />
                Sep 18 / “Mentoring was the best hour of my week.”
              </p>
            </div>
            <button className="action" onClick={() => setRevised(!revised)}>
              {revised ? "Undo correction" : "It was the late handoffs"}{" "}
              <ArrowUpRight size={17} />
            </button>
          </article>
        </section>
        {gallery}
        <section className="final">
          <article>
            <strong>2027 / First experiment</strong>
            <h2>{plan}</h2>
            <p>{action}</p>
            <button className="action" onClick={() => go(0)}>
              Back to the start <ArrowUp size={16} />
            </button>
          </article>
        </section>
      </main>
    </>
  );
}
