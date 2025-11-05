import Head from "next/head";
import Link from "next/link";
import { chapters, getChapterBySlug, getChapterSlugs } from "../../data/chapters";

export default function ChapterPage({ chapter }) {
  if (!chapter) return null;
  const idx = chapters.findIndex(c => c.slug === chapter.slug);
  const prev = idx > 0 ? chapters[idx - 1] : null;
  const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;

  return (
    <>
      <Head>
        <title>{chapter.title} ? Starforge Chronicles</title>
        <meta name="description" content={chapter.summary} />
      </Head>
      <main>
        <header>
          <h1 style={{ marginBottom: 0 }}>{chapter.title}</h1>
          <nav>
            <Link href="/">Table of Contents</Link>
            {prev && <Link href={`/chapter/${prev.slug}`}>? {prev.title}</Link>}
            {next && <Link href={`/chapter/${next.slug}`}>{next.title} ?</Link>}
          </nav>
        </header>

        {chapter.sections.map((s, i) => (
          <section key={i} className="card" style={{ marginBottom: "1rem" }}>
            {s.heading && <h3 style={{ marginTop: 0 }}>{s.heading}</h3>}
            {s.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </section>
        ))}

        <hr />
        <nav style={{ display: "flex", justifyContent: "space-between" }}>
          <div>{prev && <Link href={`/chapter/${prev.slug}`}>? {prev.title}</Link>}</div>
          <div>{next && <Link href={`/chapter/${next.slug}`}>{next.title} ?</Link>}</div>
        </nav>

        <footer>
          ? {new Date().getFullYear()} A. I. Scribe ? All rights reserved.
        </footer>
      </main>
    </>
  );
}

export async function getStaticPaths() {
  const paths = getChapterSlugs().map((slug) => ({ params: { slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const chapter = getChapterBySlug(params.slug);
  return { props: { chapter } };
}
