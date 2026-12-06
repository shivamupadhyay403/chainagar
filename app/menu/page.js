import { rates, offers } from "@/lib/site";
import Reveal from "@/components/Reveal";
import MenuBrowser from "@/components/MenuBrowser";

export const metadata = {
  title: "Rate List: Chai, Coffee, Momos, Pizza & Snacks",
  description: "Chai Nagar Bhadohi rate list: masala chai, coffee, shakes, momos, rolls, burgers, pizza and combos.",
  alternates: { canonical: "/menu/" },
};

export default function Menu() {
  return (
    <section className="sec" style={{ paddingTop: "2rem" }}>
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Delicious Menu</span>
          <h1 className="pg">रेट <em>लिस्ट</em></h1>
          <p className="lead">Chai Nagar ki poori rate list, garma garam.</p>
        </Reveal>

        <div className="grid g2" style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
          {offers.map((o) => (
            <div className="offer" key={o}>
              <span className="ico" aria-hidden="true">🎁</span>
              <b>{o}</b>
            </div>
          ))}
        </div>

        <MenuBrowser rates={rates} />

        <p className="note center" style={{ marginTop: "2rem" }}>दाम बदल सकते हैं। Prices may change.</p>
      </div>
    </section>
  );
}
