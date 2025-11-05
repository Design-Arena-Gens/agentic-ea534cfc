import Head from "next/head";
import Link from "next/link";
import { chapters } from "../data/chapters";
import { useMemo, useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter(c =>
      c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <Head>
        <title>Starforge Chronicles ? A Web Novel</title>
        <meta name="description" content="An original sci?fi web novel about an engineer thrust into command aboard a haunted generation ship." />
      </Head>
      <main>
        <header>
          <h1>Starforge Chronicles</h1>
          <nav>
            <Link href="#chapters">Chapters</Link>
            <Link href="/chapter/prologue">Start Reading</Link>
          </nav>
        </header>

        <p className="card">
          An original serial by A. I. Scribe. Weekly updates. Explore the
          mystery of the generation ship <em>Helios</em> and the sentience
          awakening within its hull.
        </p>

        <div style={{ marginTop: "1.5rem" }}>
          <input
            type="search"
            placeholder="Search chapters..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search chapters"
          />
        </div>

        <h2 id="chapters" style={{ marginTop: "2rem" }}>Chapters</h2>
        <section className="chapters">
          {filtered.map((c) => (
            <article key={c.slug} className="card">
              <h3 style={{ marginTop: 0 }}>
                <Link href={`/chapter/${c.slug}`}>{c.title}</Link>
              </h3>
              <p style={{ marginTop: ".5rem" }}>{c.summary}</p>
              <p style={{ opacity: .7 }}>~{c.wordCount.toLocaleString()} words</p>
              <Link href={`/chapter/${c.slug}`}>Read chapter ?</Link>
            </article>
          ))}
        </section>

        <footer>
          ? {new Date().getFullYear()} A. I. Scribe ? All rights reserved.
        </footer>
      </main>
    </>
  );
}
