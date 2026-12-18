import { Fragment, useRef } from 'react';
import Orbits from './Orbits.jsx';
import ServicePill from './ServicePill.jsx';
import usePointerParallax from '../hooks/usePointerParallax.js';

const SERVICES = [
  { label: 'Tax planning', pos: 'service--tl', delay: 1.0, float: 0 },
  { label: 'Payroll', pos: 'service--tr', delay: 1.1, float: 1.4 },
  { label: 'Bookkeeping', pos: 'service--bl', delay: 1.2, float: 2.6 },
  { label: 'Advisory', pos: 'service--br', delay: 1.3, float: 0.8 },
];

// Split a line into words so each can rise in on load.
function Words({ text, start }) {
  const words = text.split(' ');
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className="word">
        <span style={{ animationDelay: `${start + i * 0.07}s` }}>{w}</span>
      </span>
      {i < words.length - 1 ? ' ' : null}
    </Fragment>
  ));
}

export default function Hero() {
  const ref = useRef(null);
  usePointerParallax(ref);

  return (
    <section className="hero" id="home" ref={ref}>
      <div className="hero__bg" aria-hidden="true">
        <img src="/sacramento-skyline.jpg" alt="" />
      </div>
      <div className="hero__fade" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__stage">
        <Orbits />

        <div className="hero__services" id="services">
          {SERVICES.map((s) => (
            <ServicePill
              key={s.label}
              label={s.label}
              href="#services"
              className={s.pos}
              delay={s.delay}
              floatDelay={s.float}
            />
          ))}
        </div>

        <div className="hero__content">
          <p className="eyebrow">VAHAGN &amp; COMPANY CPA</p>
          <h1 className="hero__title">
            <span className="line">
              <Words text="Your Sacramento CPA" start={0.25} />
            </span>
            <span className="line">
              <Words text="for Small Business" start={0.5} />
            </span>
          </h1>
          <p className="hero__sub">
            Tax planning, accounting, and payroll for business owners
            <br className="br-desktop" /> in Folsom and across the Sacramento area.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="cta">
              <span className="cta__shine" aria-hidden="true" />
              Book a consultation <span className="cta__arrow">↗</span>
            </a>
            {/* phone only: one-tap call */}
            <a href="tel:+19167904159" className="cta-call">
              Call (916) 790-4159 <span className="call__arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
