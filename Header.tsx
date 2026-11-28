import { useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";

type HeaderProps = {
  cartCount: number;
  onCartOpen: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
};

const navItems = [
  ["Home", "#home"],
  ["Products", "#products"],
  ["Categories", "#categories"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Header({ cartCount, onCartOpen, searchQuery, onSearchChange }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <span className="announcement-dot" />
        Free delivery on orders over $25 <span className="announcement-divider">•</span> Sana'a, Yemen
      </div>
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Sharjah Mall home">
          <span className="brand-mark">S</span>
          <span>
            <strong>Sharjah Mall</strong>
            <small>Freshly yours</small>
          </span>
        </a>

        <nav className={mobileOpen ? "main-nav mobile-open" : "main-nav"} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <label className="header-search">
            <Search size={17} strokeWidth={2.2} />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
            />
          </label>
          <button className="cart-trigger" onClick={onCartOpen} aria-label={`Open cart with ${cartCount} items`}>
            <ShoppingBag size={19} />
            <span className="cart-label">Cart</span>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <button className="mobile-menu-button" onClick={() => setMobileOpen((open) => !open)} aria-label="Toggle navigation">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
