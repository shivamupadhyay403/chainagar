import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="sec center">
      <div className="wrap">
        <p style={{ fontSize: "4rem", margin: 0 }} aria-hidden="true">☕</p>
        <h1 className="pg">यह पन्ना <em>नहीं मिला</em></h1>
        <p className="lead" style={{ margin: "0 auto 1.4rem" }}>Chai thandi ho gayi, ye page yahan nahi hai.</p>
        <Link className="btn y" href="/">होम पर चलिए</Link>
      </div>
    </section>
  );
}
