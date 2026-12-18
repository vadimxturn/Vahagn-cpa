import { useEffect, useRef, useState } from 'react';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact us', href: '#contact' },
];

export default function Header() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const itemRefs = useRef([]);

  const current = hover ?? active;

  // Lock page scroll and allow Esc to close while the phone menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  // Slide the gold pill under whichever item is hovered (or active).
  useEffect(() => {
    const measure = () => {
      const el = itemRefs.current[current];
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [current]);

  return (
    <header className="header">
      <a href="#home" className="header__logo" aria-label="Vahagn & Company CPA home">
        <img src="/logo.png" alt="Vahagn & Company CPA" width="175" height="50" />
      </a>

      <nav
        className={`menu ${menuOpen ? 'is-open' : ''}`}
        aria-label="Main"
        onMouseLeave={() => setHover(null)}
      >
        <span className="menu__pill" style={{ transform: `translateX(${pill.left}px)`, width: pill.width }} />
        {NAV.map((item, i) => (
          <a
            key={item.label}
            href={item.href}
            ref={(el) => (itemRefs.current[i] = el)}
            className={`menu__item ${i === current ? 'is-current' : ''}`}
            aria-current={i === active ? 'page' : undefined}
            onMouseEnter={() => setHover(i)}
            onClick={() => {
              setActive(i);
              setMenuOpen(false);
            }}
          >
            {item.label}
          </a>
        ))}
        <a href="tel:+19167904159" className="menu__call">
          Call (916) 790-4159 <span>↗</span>
        </a>
      </nav>

      <div
        className={`menu-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <a href="tel:+19167904159" className="call">
        (916) 790-4159 <span className="call__arrow">↗</span>
      </a>

      <button
        className={`burger ${menuOpen ? 'is-open' : ''}`}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
