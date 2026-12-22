import { useEffect, useState } from 'react';
import { useInView } from './Kintsugi/Kintsugi.jsx';

// <BrowserWindow /> and <VaporType /> come from React Bits Pro (licensed registry).
// Once they are installed with `npx shadcn@latest add @reactbits-starter/...`, they are
// picked up here automatically; until then a lightweight look-alike stands in.
const found = import.meta.glob(
  [
    '/src/components/**/{BrowserWindow,browser-window,VaporType,vapor-type}.{jsx,tsx,js}',
    '!/src/components/ProSlots.jsx'
  ],
  { eager: true }
);
const pick = pattern => {
  const key = Object.keys(found).find(path => pattern.test(path));
  if (!key) return null;
  const mod = found[key];
  return mod.default || Object.values(mod).find(value => typeof value === 'function') || null;
};
const ProBrowserWindow = pick(/browser-?window/i);
const ProVaporType = pick(/vapor-?type/i);

const FallbackWindow = ({ pages, accentColor }) => {
  const [index, setIndex] = useState(0);
  const [ref, inView] = useInView(0.3);
  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => setIndex(value => (value + 1) % pages.length), 3600);
    return () => clearInterval(timer);
  }, [inView, pages.length]);
  const page = pages[index];
  return (
    <div ref={ref} className="fallback-window" style={{ '--accent': accentColor }}>
      <div className="fallback-window__bar">
        <span className="fallback-window__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="fallback-window__url" key={page.url}>
          {page.url}
        </span>
      </div>
      <div className="fallback-window__page">
        {pages.map((item, i) => (
          <img key={item.url} src={item.src} alt={item.alt} data-active={i === index ? '' : undefined} />
        ))}
        <span className="fallback-window__loader" key={index} aria-hidden="true" />
      </div>
    </div>
  );
};

export const GalleryWindow = props =>
  ProBrowserWindow ? <ProBrowserWindow {...props} /> : <FallbackWindow {...props} />;

const FallbackVapor = ({ text }) => {
  const [ref, inView] = useInView(0.5);
  return (
    <span ref={ref} className="fallback-vapor" data-in={inView ? '' : undefined} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span className="fallback-vapor__word" key={w} aria-hidden="true">
          {[...word].map((char, c) => (
            <span key={c} style={{ '--i': w * 6 + c }}>
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

export const VaporHeadline = ({ text, ...props }) =>
  ProVaporType ? <ProVaporType text={text} {...props} /> : <FallbackVapor text={text} />;

export const hasProComponents = Boolean(ProBrowserWindow && ProVaporType);
