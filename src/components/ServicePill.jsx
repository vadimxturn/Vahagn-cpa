export default function ServicePill({ label, href, className = '', delay = 0, floatDelay = 0 }) {
  return (
    <a
      href={href}
      className={`service ${className}`}
      style={{ '--in-delay': `${delay}s`, '--float-delay': `${floatDelay}s` }}
    >
      <span className="service__dot" />
      {label}
    </a>
  );
}
