import { BadgeCheck, Leaf, Sparkles, Truck } from "lucide-react";

const features = [
  { icon: Leaf, title: "Fresh products", text: "Picked with care" },
  { icon: Truck, title: "Fast delivery", text: "At your door, on time" },
  { icon: BadgeCheck, title: "Best prices", text: "Everyday value" },
  { icon: Sparkles, title: "Easy shopping", text: "Simple by design" },
];

export default function Features() {
  return <section className="features-section"><div className="container features-grid">{features.map(({ icon: Icon, title, text }) => <div className="feature-item" key={title}><span className="feature-icon"><Icon size={21} /></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>;
}
