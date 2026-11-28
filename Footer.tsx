import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return <footer className="site-footer"><div className="container footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark">S</span><span><strong>Sharjah Mall</strong><small>Freshly yours</small></span></a><div className="footer-tagline">A better way to<br /><em>fill your table.</em></div><div className="footer-links"><div><span>Explore</span><a href="#products">Products</a><a href="#categories">Categories</a><a href="#about">About us</a></div><div><span>Say hello</span><a href="#contact">Contact <ArrowUpRight size={13} /></a><a href="mailto:hello@sharjahmall.example">Email us <ArrowUpRight size={13} /></a></div></div></div><div className="container footer-bottom"><span>© 2024 Sharjah Mall. Crafted with care.</span><span>Made for Sana'a, Yemen</span></div></footer>;
}
