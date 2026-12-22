import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { branches, jagged, linePath, ribbon } from './crack.js';
import './Kintsugi.css';

/** Adds data-in once the element scrolls into view (or at once with reduced motion). */
export const useInView = (threshold = 0.25) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
};

/** Metallic gold: dark old-gold with bright bands, laid across the whole drawing. */
const GoldFill = ({ id, x2 = 100, y2 = 125 }) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={x2} y2={y2}>
    <stop offset="0" stopColor="#7a5a17" />
    <stop offset="0.16" stopColor="#c99a3b" />
    <stop offset="0.24" stopColor="#f6e4a6" />
    <stop offset="0.33" stopColor="#b8892e" />
    <stop offset="0.5" stopColor="#8f6a1e" />
    <stop offset="0.6" stopColor="#e9cd84" />
    <stop offset="0.68" stopColor="#fff3c9" />
    <stop offset="0.78" stopColor="#c0923a" />
    <stop offset="1" stopColor="#7a5a17" />
  </linearGradient>
);

/**
 * Draws a set of cracks as raised gold repairs: a soft dark fracture shadow, the
 * gold ribbon itself, and a thin bright glint along the top edge.
 * Each crack is { pts, width, taper, seed }.
 */
const GoldCracks = ({ cracks, uid, scale = 1, animate = true, baseDelay = 0, gold, w = 100, h = 125 }) => {
  const shapes = useMemo(
    () =>
      cracks.map((c, i) => ({
        body: ribbon(c.pts, { width: c.width, taper: c.taper, seed: (c.seed || 1) * 13 + i, wobble: c.wobble ?? 0.5 }),
        line: linePath(c.pts),
        width: c.width
      })),
    [cracks]
  );
  return (
    <>
      <defs>
        {gold ? null : <GoldFill id={`gold-${uid}`} x2={w} y2={h} />}
        <filter id={`shadow-${uid}`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={0.45 * scale} />
        </filter>
        {animate &&
          shapes.map((s, i) => (
            <mask id={`m-${uid}-${i}`} key={i} maskUnits="userSpaceOnUse" x="-5%" y="-5%" width="110%" height="110%">
              <path
                className="crack-reveal"
                d={s.line}
                pathLength="1"
                stroke="#fff"
                strokeWidth={Math.max(s.width * 5, 3 * scale)}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                style={{ '--delay': `${baseDelay + i * 85}ms` }}
              />
            </mask>
          ))}
      </defs>
      {shapes.map((s, i) => (
        <g key={i} mask={animate ? `url(#m-${uid}-${i})` : undefined}>
          {/* the break itself, a dark hairline gap a little wider than the gold */}
          <path d={s.body} fill="rgba(36, 22, 4, 0.55)" transform={`translate(${0.28 * scale} ${0.42 * scale})`} filter={`url(#shadow-${uid})`} />
          <path d={s.body} fill={gold || `url(#gold-${uid})`} stroke="rgba(92, 64, 14, 0.55)" strokeWidth={0.08 * scale} />
          {/* specular glint on the lacquer ridge */}
          <path
            d={s.line}
            fill="none"
            stroke="#fff8de"
            strokeOpacity="0.75"
            strokeWidth={Math.max(s.width * 0.16, 0.05 * scale)}
            strokeLinecap="round"
            strokeLinejoin="round"
            transform={`translate(${-0.12 * scale} ${-0.12 * scale})`}
          />
        </g>
      ))}
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Shard image: the photo is broken along a crack network (100 x 125)   */
/* and the pieces drift back together. Shard edges follow the same       */
/* jagged lines as the gold, so the repair sits exactly on the break.    */
/* The breaks stay in the upper frame so lower-centre subjects stay whole */
/* ------------------------------------------------------------------ */
const NODES = {
  TL: [0, 0], TR: [100, 0], BR: [100, 125], BL: [0, 125],
  A: [36, 0], B: [40, 34], C: [0, 41], D: [67, 0], E: [61, 50],
  F: [22, 63], G: [85, 57], H: [100, 29], I: [0, 82], J: [100, 90]
};
// crack edges [from, to, seed]; the main breaks
const EDGES = {
  AB: ['A', 'B', 11], BC: ['B', 'C', 12], DE: ['D', 'E', 13], EB: ['E', 'B', 14],
  CF: ['C', 'F', 15], FE: ['F', 'E', 16], EG: ['E', 'G', 17], GH: ['G', 'H', 18],
  FI: ['F', 'I', 19], GJ: ['G', 'J', 20]
};
const EDGE_WIDTH = { AB: 1.05, BC: 0.95, DE: 1.15, EB: 0.85, CF: 0.9, FE: 1.2, EG: 1.1, GH: 0.9, FI: 0.75, GJ: 0.8 };
// faces: sequence of steps, each an edge (prefix '-' = reversed) or a node (straight border run)
const FACES = [
  { path: ['TL', 'A', 'AB', 'BC'], from: [-7, -7, -3] },
  { path: ['A', 'D', 'DE', 'EB', '-AB'], from: [0, -10, 2] },
  { path: ['D', 'TR', 'H', '-GH', '-EG', '-DE'], from: [8, -7, 3] },
  { path: ['C', '-BC', '-EB', '-FE', '-CF'], from: [-9, -1, -2] },
  { path: ['C', 'CF', 'FI'], from: [-10, 3, 3] },
  { path: ['H', 'J', '-GJ', 'GH'], from: [10, 2, -3] },
  { path: ['I', '-FI', 'FE', 'EG', 'GJ', 'J', 'BR', 'BL'], from: [0, 7, 0] }
];

// layout 'top' keeps the breaks in the upper frame; 'bottom' squeezes them into the lower 45%
// (for portraits, where the face sits high in the frame)
const placeNodes = layout =>
  Object.fromEntries(
    Object.entries(NODES).map(([k, [x, y]]) => [k, layout === 'bottom' ? [x, 125 - y * 0.6] : [x, y]])
  );

const buildNetwork = layout => {
  const nodes = placeNodes(layout);
  const lines = {};
  Object.entries(EDGES).forEach(([key, [a, b, seed]]) => {
    lines[key] = jagged([nodes[a], nodes[b]], { seed, rough: 0.3, minLen: 1.4 });
  });
  const faces = FACES.map(face => {
    const pts = [];
    face.path.forEach(step => {
      if (nodes[step]) pts.push(nodes[step]);
      else {
        const rev = step.startsWith('-');
        const line = lines[rev ? step.slice(1) : step];
        pts.push(...(rev ? [...line].reverse() : line));
      }
    });
    return { ...face, points: pts.map(p => p.join(',')).join(' ') };
  });
  const cracks = Object.keys(EDGES).map((key, i) => ({
    pts: lines[key],
    width: EDGE_WIDTH[key],
    // ends that meet another crack stay full; ends at the frame edge thin out a little
    taper: [0.35, 0.35],
    seed: 40 + i
  }));
  // hairline offshoots that are not shard edges
  const hairs = [
    ...branches(lines.FE, { seed: 5, count: 2, length: 9 }),
    ...branches(lines.DE, { seed: 8, count: 1, length: 8 }),
    ...branches(lines.EG, { seed: 9, count: 1, length: 7 }),
    ...branches(lines.BC, { seed: 4, count: 1, length: 7 })
  ].map((pts, i) => ({ pts, width: 0.5, taper: [0.25, 1], seed: 90 + i, wobble: 0.3 }));
  return { faces, cracks: [...cracks, ...hairs] };
};

const NETWORKS = { top: buildNetwork('top'), bottom: buildNetwork('bottom') };

export const ShardImage = ({ src, alt, className = '', layout = 'top' }) => {
  const [ref, inView] = useInView(0.2);
  const NETWORK = NETWORKS[layout] || NETWORKS.top;
  const uid = useId().replace(/:/g, '');
  return (
    <figure ref={ref} className={`shard-image ${className}`} data-in={inView ? '' : undefined}>
      <svg viewBox="0 0 100 125" role="img" aria-label={alt} preserveAspectRatio="xMidYMid slice">
        <defs>
          {NETWORK.faces.map((face, index) => (
            <clipPath id={`c-${uid}-${index}`} key={index}>
              <polygon points={face.points} />
            </clipPath>
          ))}
        </defs>
        {NETWORK.faces.map((face, index) => (
          <g
            key={index}
            className="shard-image__shard"
            style={{
              '--dx': `${face.from[0]}px`,
              '--dy': `${face.from[1]}px`,
              '--rot': `${face.from[2]}deg`,
              '--delay': `${index * 60}ms`
            }}
          >
            <image
              href={src}
              x="0"
              y="0"
              width="100"
              height="125"
              preserveAspectRatio="xMidYMid slice"
              clipPath={`url(#c-${uid}-${index})`}
            />
          </g>
        ))}
        <g className="shard-image__seams">
          <GoldCracks cracks={NETWORK.cracks} uid={uid} baseDelay={700} />
        </g>
      </svg>
    </figure>
  );
};

/* ------------------------------------------------------------------ */
/* Seam: a gold crack running across the page between sections.         */
/* ------------------------------------------------------------------ */
const buildSeam = seed => {
  const main = jagged(
    [[-10, 31], [170, 27], [330, 38], [520, 24], [700, 35], [880, 22], [1040, 33], [1210, 29]],
    { seed, rough: 0.22, minLen: 7 }
  );
  const offs = branches(main, { seed: seed + 1, count: 5, length: 38, rough: 0.3, minLen: 4 });
  return [
    { pts: main, width: 3.1, taper: [0.9, 0.9], seed, wobble: 0.65 },
    ...offs.map((pts, i) => ({ pts, width: 1.7, taper: [0.2, 1], seed: seed + 10 + i, wobble: 0.4 }))
  ];
};
const SEAMS = [buildSeam(21), buildSeam(57)];

export const Seam = ({ flip = false, variant = 0, className = '' }) => {
  const [ref, inView] = useInView(0.4);
  const uid = useId().replace(/:/g, '');
  return (
    <div ref={ref} className={`seam ${className}`} data-in={inView ? '' : undefined} aria-hidden="true">
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
        <GoldCracks cracks={SEAMS[variant % SEAMS.length]} uid={uid} scale={4} w={1200} h={60} />
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Crack: a small standalone repair, e.g. across a card corner.         */
/* ------------------------------------------------------------------ */
export const Crack = ({ points, seed = 1, width = 1.6, size = [100, 100], className = '', hairs = 1 }) => {
  const [ref, inView] = useInView(0.3);
  const uid = useId().replace(/:/g, '');
  const cracks = useMemo(() => {
    const main = jagged(points, { seed, rough: 0.28, minLen: 2.5 });
    return [
      { pts: main, width, taper: [0.15, 1], seed },
      ...branches(main, { seed: seed + 2, count: hairs, length: size[0] * 0.22, minLen: 2 }).map((pts, i) => ({
        pts,
        width: width * 0.5,
        taper: [0.2, 1],
        seed: seed + 5 + i
      }))
    ];
  }, [points, seed, width, size, hairs]);
  return (
    <svg
      ref={ref}
      className={`crack ${className}`}
      data-in={inView ? '' : undefined}
      viewBox={`0 0 ${size[0]} ${size[1]}`}
      aria-hidden="true"
    >
      <GoldCracks cracks={cracks} uid={uid} scale={size[0] / 100} w={size[0]} h={size[1]} />
    </svg>
  );
};

/** Fades and lifts its children in when scrolled into view. */
export const Reveal = ({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) => {
  const [ref, inView] = useInView(0.15);
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      data-in={inView ? '' : undefined}
      style={{ '--delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
};
