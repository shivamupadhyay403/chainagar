import Link from "next/link";
import { site, rates, offers } from "@/lib/site";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import TeaScene from "@/components/TeaScene";

const icons = {
  "चाय": "☕", "गरम कॉफ़ी": "☕", "कोल्ड कॉफ़ी": "🧋", "मॉकटेल": "🍹", "मिल्क शेक": "🥤",
  "रोल": "🌯", "मैगी": "🍜", "सैंडविच": "🥪", "बर्गर": "🍔", "पिज़्ज़ा": "🍕",
  "चाइनीज़ कॉर्नर": "🥡", "फ्रेंच फ्राइज़": "🍟", "मोमोज़": "🥟", "स्मॉल बाइट्स": "🥖", "कॉम्बो": "🎁",
};

const reasons = [
  { i: "🏺", t: "कुल्हड़ की खुशबू", d: "मिट्टी के कुल्हड़ का सोंधापन, हर घूँट में।" },
  { i: "🫚", t: "ताज़ा अदरक-इलायची", d: "कुटा हुआ मसाला, कड़क पत्ती और उबला हुआ दूध।" },
  { i: "🤝", t: "बातों का अड्डा", d: "दोस्त, परिवार या अकेले: बैठिए, चाय पीजिए।" },
];

const steps = [
  { n: "१", t: "दूध उबले", d: "ताज़ा दूध धीमी आँच पर" },
  { n: "२", t: "मसाला पड़े", d: "अदरक, इलायची और कड़क पत्ती" },
  { n: "३", t: "कुल्हड़ में आए", d: "छनकर सीधे आपके हाथ में" },
];

export default function Home() {
  const teas = rates[0][1];
  const combos = rates[rates.length - 1][1].slice(0, 3);
  const totalItems = rates.reduce((n, [, items]) => n + items.length, 0);
  const teaPrices = teas.map((t) => t[2]).filter((p) => typeof p === "number");
  const fromPrice = Math.min(...teaPrices);
  // Skip the bare coffee flavours (Plain, Hazelnut...) so every ticker word makes sense on its own.
  const ticker = [
    ...rates.flatMap(([title, items], i) => (i === 1 || i === 2 ? [] : items.map((it) => it[1]))),
    "Hot coffee",
    "Cold coffee",
  ].filter((n) => n.length < 24 && !n.includes("+")).slice(0, 40);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div>
            <Reveal><span className="eyebrow">भदोही · Bhadohi</span></Reveal>
            <Reveal delay={80}><h1>{site.hindi}</h1></Reveal>
            <Reveal delay={160}><p className="tag">गरम चाय, कुल्हड़ की खुशबू और बातों का अड्डा।</p></Reveal>
            <Reveal delay={220}><p className="tag-en">Hot chai and good company in Bhadohi.</p></Reveal>
            <Reveal delay={300}>
              <Link className="btn y" href="/menu/">रेट लिस्ट देखिए <span className="arrow">→</span></Link>
              <Link className="btn" href="/contact/">दुकान कहाँ है?</Link>
            </Reveal>
          </div>
          <Reveal variant="zoom" delay={150} className="scene">
            <TeaScene />
            <div className="badge b1">☕ Chai from <b>₹{fromPrice}</b></div>
            <div className="badge b2">🔥 Garma garam, <b>roz taza</b></div>
          </Reveal>
        </div>
      </section>

      {/* TICKER */}
      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[0, 1].map((k) => (
            <div key={k} style={{ display: "flex", gap: "2.4rem" }}>
              {ticker.map((n) => (
                <span key={k + n}>{n}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="sec">
        <div className="wrap">
          <div className="stats">
            <Reveal className="stat"><CountUp to={totalItems} suffix="+" /><span>items on the menu</span></Reveal>
            <Reveal className="stat" delay={100}><CountUp to={rates.length} /><span>categories</span></Reveal>
            <Reveal className="stat" delay={200}><CountUp to={fromPrice} prefix="₹" /><span>chai starts at</span></Reveal>
            <Reveal className="stat" delay={300}><CountUp to={teas.length} /><span>kinds of chai</span></Reveal>
          </div>
        </div>
      </section>

      {/* TODAY'S CHAI */}
      <section className="sec alt">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">आज की चाय</span>
            <h2 className="h2">Adrak, elaichi, kulhad: <em>pick your cup</em></h2>
          </Reveal>
          <div className="grid g3">
            {teas.map(([h, e, p], i) => (
              <Reveal key={e} delay={i * 80} className="card tea">
                <div>
                  <h3>{h}</h3>
                  <small>{e}</small>
                </div>
                {p ? <span className="price">₹{p}</span> : null}
              </Reveal>
            ))}
          </div>
          <Reveal className="center" delay={100}>
            <p style={{ marginTop: "1.8rem" }}><Link className="btn" href="/menu/">पूरी लिस्ट <span className="arrow">→</span></Link></p>
          </Reveal>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="sec">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">सिर्फ़ चाय नहीं</span>
            <h2 className="h2">चाय के साथ <em>बहुत कुछ</em></h2>
            <p className="lead">Coffee, shakes, momos, pizza, burger and more. Pick a category to jump straight to its rates.</p>
          </Reveal>
          <div className="grid g4">
            {rates.map(([title, items], i) => (
              <Reveal key={title} delay={(i % 4) * 70}>
                <Link className="card" href={`/menu/#cat-${i}`}>
                  <span className="ico" aria-hidden="true">{icons[title] || "•"}</span>
                  <h3>{title}</h3>
                  <span className="count">{items.length} items</span>
                  <br />
                  <span className="go">देखिए →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="sec alt">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">क्यों हमारी चाय?</span>
            <h2 className="h2">Three reasons people <em>come back</em></h2>
          </Reveal>
          <div className="grid g3">
            {reasons.map((r, i) => (
              <Reveal key={r.t} delay={i * 100} className="card">
                <span className="ico" aria-hidden="true">{r.i}</span>
                <h3>{r.t}</h3>
                <p className="muted">{r.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW CHAI IS MADE */}
      <section className="sec">
        <div className="wrap center">
          <Reveal>
            <span className="eyebrow">चाय कैसे बनती है</span>
            <h2 className="h2">From the pot to <em>your kulhad</em></h2>
          </Reveal>
          <div className="steps">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 180} className="step">
                <div className="n">{s.n}</div>
                <h3>{s.t}</h3>
                <p className="muted">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMBOS + OFFERS */}
      <section className="sec alt">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">कॉम्बो और ऑफ़र</span>
            <h2 className="h2">Better <em>together</em></h2>
          </Reveal>
          <div className="grid g3">
            {combos.map(([h, e, p], i) => (
              <Reveal key={e} delay={i * 90} className="card tea">
                <div>
                  <h3>{h}</h3>
                  <small>{e}</small>
                </div>
                {p ? <span className="price">₹{p}</span> : null}
              </Reveal>
            ))}
          </div>
          <div className="grid g2">
            {offers.map((o, i) => (
              <Reveal key={o} delay={i * 120} className="offer">
                <span className="ico" aria-hidden="true">🎁</span>
                <b>{o}</b>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec">
        <div className="wrap">
          <Reveal variant="zoom" className="cta">
            <span className="eyebrow">आइए, बैठिए</span>
            <h2 className="h2">चाय तैयार है, <em>आप कब आ रहे हैं?</em></h2>
            <p className="lead" style={{ margin: "0 auto 1.4rem" }}>सुबह से रात तक, गरम चाय आपका इंतज़ार करती है।</p>
            <Link className="btn y" href="/contact/">रास्ता और समय देखिए <span className="arrow">→</span></Link>
            <Link className="btn" href="/menu/">रेट लिस्ट</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
