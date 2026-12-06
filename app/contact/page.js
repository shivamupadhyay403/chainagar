import Link from "next/link";
import { site } from "@/lib/site";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Address & Timings",
  description: "Find Chai Nagar in Bhadohi, Uttar Pradesh: address, timings and phone.",
  alternates: { canonical: "/contact/" },
};

const tips = [
  ["गरम-गरम", "🔥", "Sabse achhi chai taza ubaal par milti hai, isliye subah aur shaam ki bheed mein bhi thoda ruk jaiye."],
  ["साथ आइए", "🤝", "Dost aur parivaar ke saath baithne ki jagah hai. Akele aayenge to bhi baat karne wala mil jaayega."],
  ["भुगतान", "💳", "TODO: batayiye ki UPI / cash dono chalte hain ya nahi."],
  ["पार्सल", "🛍️", "TODO: parcel ya delivery ho to yahan likhiye."],
];

export default function Contact() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Chai Nagar " + site.address)}`;
  const wa = site.phoneRaw ? `https://wa.me/${site.phoneRaw.replace(/\D/g, "")}` : "";

  // Only include fields that are filled in, so the SEO data never says something false.
  const ld = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: site.fullName,
    url: site.url,
    description: site.description,
    address: { "@type": "PostalAddress", streetAddress: site.address, addressCountry: "IN" },
  };
  if (site.phoneRaw) ld.telephone = site.phoneRaw;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="sec" style={{ paddingTop: "2rem" }}>
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Find us</span>
            <h1 className="pg">दुकान का <em>पता</em></h1>
            <p className="lead">{site.address}</p>
            {site.hours && <p className="lead">{site.hours}</p>}
            <p style={{ marginTop: "1rem" }}>
              <a className="btn y" href={map} target="_blank" rel="noopener">Google Maps पर खोलिए <span className="arrow">→</span></a>
              {site.phone && <a className="btn" href={`tel:${site.phoneRaw}`}>फ़ोन करें: {site.phone}</a>}
              {wa && <a className="btn" href={wa} target="_blank" rel="noopener">WhatsApp</a>}
            </p>
            {/* TODO: fill address, hours and phone in lib/site.js; they appear here automatically. */}
          </Reveal>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">पता और समय</span>
            <h2 className="h2">Ek nazar <em>mein</em></h2>
          </Reveal>
          <div className="grid g3">
            <Reveal className="card">
              <span className="ico" aria-hidden="true">📍</span>
              <h3>पता</h3>
              <p className="muted">{site.address}</p>
            </Reveal>
            <Reveal delay={100} className="card">
              <span className="ico" aria-hidden="true">🕒</span>
              <h3>समय</h3>
              <p className="muted">{site.hours || "Jaldi hi yahan dukaan ka samay likha jaayega."}</p>
            </Reveal>
            <Reveal delay={200} className="card">
              <span className="ico" aria-hidden="true">📞</span>
              <h3>फ़ोन</h3>
              <p className="muted">
                {site.phone ? <a href={`tel:${site.phoneRaw}`}>{site.phone}</a> : "Jaldi hi yahan number jodiye."}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">कैसे पहुँचें</span>
            <h2 className="h2">Dukaan <em>tak rasta</em></h2>
            {/* TODO: give a landmark or two, e.g. "Bus stand se paidal 5 minute, ... ke saamne". */}
            <p className="lead">
              Yahan koi jaana-pehchana landmark likhiye (bus stand, chauraha, mandir ya bazaar ke paas), taaki pehli baar aane wale ko dhoondhne mein dikkat na ho.
            </p>
            <p><a className="btn y" href={map} target="_blank" rel="noopener">Rasta dekhiye <span className="arrow">→</span></a></p>
          </Reveal>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">आने से पहले</span>
            <h2 className="h2">Kaam ki <em>baatein</em></h2>
          </Reveal>
          <div className="grid g4">
            {tips.map(([t, i, d], n) => (
              <Reveal key={t} delay={n * 90} className="card">
                <span className="ico" aria-hidden="true">{i}</span>
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal variant="zoom" className="cta">
            <span className="eyebrow">आइए</span>
            <h2 className="h2">Chai aapka <em>intezaar</em> kar rahi hai</h2>
            <p className="lead" style={{ margin: "0 auto 1.4rem" }}>Aane se pehle rate list dekhna chahein to ek click mein.</p>
            <Link className="btn y" href="/menu/">रेट लिस्ट देखिए <span className="arrow">→</span></Link>
            <Link className="btn" href="/about/">हमारी कहानी</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
