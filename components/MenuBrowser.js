"use client";
import { useEffect, useState } from "react";

const icons = {
  "चाय": "☕", "गरम कॉफ़ी": "☕", "कोल्ड कॉफ़ी": "🧋", "मॉकटेल": "🍹", "मिल्क शेक": "🥤",
  "रोल": "🌯", "मैगी": "🍜", "सैंडविच": "🥪", "बर्गर": "🍔", "पिज़्ज़ा": "🍕",
  "चाइनीज़ कॉर्नर": "🥡", "फ्रेंच फ्राइज़": "🍟", "मोमोज़": "🥟", "स्मॉल बाइट्स": "🥖", "कॉम्बो": "🎁",
};

// Interactive rate list: category tabs + live search. Deep-link with /menu/#cat-3.
export default function MenuBrowser({ rates }) {
  const [active, setActive] = useState("all");
  const [q, setQ] = useState("");

  useEffect(() => {
    const m = window.location.hash.match(/^#cat-(\d+)$/);
    if (m && rates[Number(m[1])]) setActive(m[1]);
  }, [rates]);

  const needle = q.trim().toLowerCase();
  const sections = rates
    .map(([title, items], i) => ({
      i,
      title,
      items: needle ? items.filter(([h, e]) => (h + " " + e).toLowerCase().includes(needle)) : items,
    }))
    .filter((s) => s.items.length && (needle || active === "all" || active === String(s.i)));

  return (
    <>
      <input
        className="search"
        type="search"
        placeholder="खोजिए: chai, momos, pizza…"
        aria-label="Search the rate list"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      <div className="tabs" role="toolbar" aria-label="Categories">
        <button className="tab" aria-pressed={active === "all"} onClick={() => setActive("all")}>सब कुछ</button>
        {rates.map(([title], i) => (
          <button key={title} className="tab" aria-pressed={active === String(i)} onClick={() => setActive(String(i))}>
            {icons[title] || "•"} {title}
          </button>
        ))}
      </div>

      {sections.length ? (
        <div className="menu-grid" key={active + needle}>
          {sections.map((s, n) => (
            <section className="card rate" id={`cat-${s.i}`} key={s.title} style={{ animationDelay: `${n * 60}ms` }}>
              <h2>
                <span aria-hidden="true">{icons[s.title] || "•"}</span> {s.title}
              </h2>
              <ul>
                {s.items.map(([h, e, p]) => (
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
          ))}
        </div>
      ) : (
        <p className="empty">कुछ नहीं मिला। No match, try another word.</p>
      )}
    </>
  );
}
