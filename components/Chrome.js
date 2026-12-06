import Link from "next/link";
import { site, rates } from "@/lib/site";
import Nav from "./Nav";

export function Header() {
  return <Nav hindi={site.hindi} />;
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="cols">
          <div>
            <h4>
              {site.hindi} · {site.name}
            </h4>
            <p className="muted">गरम चाय, बातों का अड्डा।</p>
          </div>
          <div>
            <h4>पता और समय</h4>
            <p className="muted">
              {site.address}
              {site.hours ? <><br />{site.hours}</> : null}
            </p>
            {site.phone && (
              <p>
                <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
              </p>
            )}
          </div>
          <div>
            <h4>जल्दी जाइए</h4>
            <ul>
              <li><Link href="/menu/">रेट लिस्ट</Link></li>
              <li><Link href="/about/">हमारी कहानी</Link></li>
              <li><Link href="/contact/">दुकान कहाँ है?</Link></li>
            </ul>
          </div>
        </div>
        <p className="copy">
          © {new Date().getFullYear()} {site.fullName}
        </p>
      </div>
    </footer>
  );
}

// Plain (non-interactive) rate list. `limit` shows only the first N categories.
export function RateList({ limit }) {
  return rates.slice(0, limit || rates.length).map(([t, items]) => (
    <section className="rate card" key={t}>
      <h3>{t}</h3>
      <ul>
        {items.map(([h, e, p]) => (
          <li key={e}>
            <div>
              <b>{h}</b> <small>{e}</small>
            </div>
            <i />
            {p ? <em>₹{p}</em> : null}
          </li>
        ))}
      </ul>
    </section>
  ));
}
