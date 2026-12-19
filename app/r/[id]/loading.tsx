import Link from "next/link";

/** Shown for the instant between tapping a recipe and it arriving. */
export default function Loading() {
  return (
    <>
      <div className="bar">
        <div className="wrap">
          <Link href="/" className="btn-soft">← Receitas</Link>
        </div>
      </div>
      <div className="hero hero-loading" />
    </>
  );
}
