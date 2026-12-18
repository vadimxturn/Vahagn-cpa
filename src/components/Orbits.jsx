/**
 * The three "Service orbits" from the Figma frame. Each ring slowly rotates
 * (alternating direction) and carries two glowing lights placed at the same
 * angles as in the design. Rings draw themselves in on load.
 */
const ORBITS = [
  { r: 440, lights: [-154.1, 18.1], duration: 90, dir: 1 },
  { r: 554, lights: [-151.8, 14.2], duration: 130, dir: -1 },
  { r: 668, lights: [-149.5, 10.3], duration: 170, dir: 1 },
];

const SIZE = 1336; // diameter of the outer orbit
const C = SIZE / 2;

export default function Orbits() {
  return (
    <div className="orbits" aria-hidden="true">
      {ORBITS.map((o, i) => (
        <div
          key={o.r}
          className="orbit"
          style={{
            '--size': `${o.r * 2}px`,
            '--dur': `${o.duration}s`,
            '--dir': o.dir === 1 ? 'normal' : 'reverse',
            '--delay': `${i * 0.18}s`,
            '--depth': i + 1,
            '--tail': o.dir,
          }}
        >
          <svg className="orbit__ring" viewBox={`0 0 ${SIZE} ${SIZE}`} width="100%" height="100%">
            <defs>
              <linearGradient id={`orbit-grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#eac178" stopOpacity="0.55" />
                <stop offset="55%" stopColor="#f7f3ea" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#eac178" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <circle
              cx={C}
              cy={C}
              r={C - 1}
              fill="none"
              stroke={`url(#orbit-grad-${i})`}
              strokeWidth={(SIZE / (o.r * 2)) * 1}
              pathLength="1"
              className="orbit__path"
            />
          </svg>
          <div className="orbit__spin">
            {o.lights.map((deg) => (
              <span key={deg} className="orbit__light" style={{ '--a': `${deg}deg` }} />
            ))}
            {/* a faint comet that travels the ring for extra life */}
            <span className="orbit__comet" style={{ '--a': `${o.lights[0] + 95}deg` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
