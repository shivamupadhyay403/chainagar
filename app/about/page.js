import Link from "next/link";
import { site } from "@/lib/site";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Our Story",
  description: "The story of Chai Nagar, a chai stop in Bhadohi.",
  alternates: { canonical: "/about/" },
};

const pillars = [
  ["ताज़ा", "☕", "Chai roz taza ubalti hai, kabhi dobara garam nahi hoti."],
  ["कुल्हड़", "🏺", "Mitti ke kulhad mein chai ka swaad alag hi hota hai."],
  ["अड्डा", "🤝", "Dost, parivaar ya akele: baithiye, chai pijiye."],
];

const steps = [
  ["१", "Doodh ubalta hai", "Taza doodh dheemi aanch par."],
  ["२", "Masala padta hai", "Kuti hui adrak, elaichi aur kadak patti."],
  ["३", "Kulhad mein aati hai", "Chhankar seedhe aapke haath mein."],
];

const promises = [
  ["सादा", "Koi dikhawa nahi. Sahi doodh, sahi patti, sahi ubaal."],
  ["साफ़", "Saaf bartan, saaf kulhad, saaf jagah."],
  ["सही दाम", "Rate list dukaan par aur website par, dono mein ek hi."],
  ["अपनापन", "Regular ho ya pehli baar, sabka swagat barabar."],
];

const faqs = [
  ["Kulhad mein chai kyun?", "Mitti ka kulhad chai ko halka sa sondha swaad deta hai, aur use ke baad mitti mein hi mil jaata hai."],
  ["Kya chai dobara garam hoti hai?", "Nahi. Chai roz taza ubalti hai, kabhi dobara garam nahi hoti."],
  ["Chai kam cheeni ya bina cheeni ki mil sakti hai?", "Haan, bas bol dijiye. Aap jaisa kahenge waisi banegi."],
  ["Kya aap parcel dete hain?", "TODO: apna jawab likhiye (parcel / delivery ho to batayiye)."],
];

export default function About() {
  return (
    <>
      <section className="sec" style={{ paddingTop: "2rem" }}>
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h1 className="pg">हमारी <em>कहानी</em></h1>
            <p className="lead">
              Chai Nagar ek chhoti si jagah hai jahan Bhadohi ruk kar chai peeta hai. Doodh, adrak, patti aur kadak ubaal. Bas.
            </p>
          </Reveal>
          {/* TODO: write your real story: who started it, when, what makes your chai special. */}
          <div className="grid g3">
            {pillars.map(([t, i, d], n) => (
              <Reveal key={t} delay={n * 100} className="card">
                <span className="ico" aria-hidden="true">{i}</span>
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">शुरुआत</span>
            <h2 className="h2">Shuruat <em>kaise hui</em></h2>
            {/* TODO: replace with the real founding story: year, who started it, why. */}
            <p className="lead">
              Yahan apni dukaan ki asli kahani likhiye: kisne shuru ki, kab, aur kyun. Do-teen vaakya bhi kaafi hain. Sachchi baat sabse achhi lagti hai.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap center">
          <Reveal>
            <span className="eyebrow">चाय कैसे बनती है</span>
            <h2 className="h2">Patila se <em>kulhad tak</em></h2>
          </Reveal>
          <div className="steps">
            {steps.map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 180} className="step">
                <div className="n">{n}</div>
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">हमारा वादा</span>
            <h2 className="h2">Humare char <em>vaade</em></h2>
          </Reveal>
          <div className="grid g4">
            {promises.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90} className="card">
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap" style={{ maxWidth: 800 }}>
          <Reveal>
            <span className="eyebrow">सवाल-जवाब</span>
            <h2 className="h2">Aapke <em>sawaal</em></h2>
          </Reveal>
          <Reveal delay={100}>
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal variant="zoom" className="cta">
            <span className="eyebrow">आइए</span>
            <h2 className="h2">Chai aapka <em>intezaar</em> kar rahi hai</h2>
            <p className="lead" style={{ margin: "0 auto 1.4rem" }}>
              {site.address}
              {site.hours ? ` · ${site.hours}` : ""}
            </p>
            <Link className="btn y" href="/contact/">दुकान कहाँ है? <span className="arrow">→</span></Link>
            <Link className="btn" href="/menu/">रेट लिस्ट</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
