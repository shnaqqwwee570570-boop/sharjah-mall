import { ArrowUpRight, Quote } from "lucide-react";

export default function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="container about-grid">
        <div className="about-visual"><div className="about-card"><span className="about-number">15</span><span>everyday<br />essentials</span></div><div className="about-stamp">Since<br /><strong>2024</strong></div></div>
        <div className="about-copy"><div className="eyebrow">A little about us</div><h2>Your everyday,<br /><em>made easier.</em></h2><p>Sharjah Mall is your neighborhood supermarket, reimagined for the way you shop today. From the ripest produce to pantry staples you can count on, we bring the best of the market to your table.</p><p>We believe good food should feel close, personal, and effortless — whether you’re stocking up for the week or finding a small treat for tonight.</p><a href="#contact" className="inline-link">Get to know us <ArrowUpRight size={16} /></a></div>
      </div>
      <div className="container quote-row"><Quote size={23} /><p>“The best meals start with the best ingredients — and a little bit of care.”</p><span>— The Sharjah Mall team</span></div>
    </section>
  );
}
