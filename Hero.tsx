import { ArrowDownRight, ArrowRight, MapPin, Sparkles } from "lucide-react";

type HeroProps = { onShopNow: () => void };

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-media" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-copy">
          <div className="eyebrow light-eyebrow"><Sparkles size={14} /> Everyday goodness, delivered</div>
          <h1>Welcome to<br /><em>Sharjah Mall</em></h1>
          <p className="hero-lede">Everything you need, all in one place.</p>
          <p className="hero-location"><MapPin size={16} /> Sana'a, Taiz Street, Yemen</p>
          <button className="button button-light" onClick={onShopNow}>Shop now <ArrowRight size={18} /></button>
        </div>
        <div className="hero-note">
          <span>01</span>
          <span className="hero-note-line" />
          <span>Fresh picks<br />for every table</span>
        </div>
        <a href="#categories" className="hero-scroll"><ArrowDownRight size={17} /> Explore the market</a>
      </div>
    </section>
  );
}
