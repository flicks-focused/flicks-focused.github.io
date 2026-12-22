import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import LineWaves from './components/LineWaves/LineWaves.jsx';
import FlexCarousel from './components/FlexCarousel/FlexCarousel.jsx';
import FluidGlass from './components/FluidGlass/FluidGlass.jsx';
import FlowingMenu from './components/FlowingMenu/FlowingMenu.jsx';
import { ShardImage, Seam, Reveal, Crack } from './components/Kintsugi/Kintsugi.jsx';
import { GalleryWindow, VaporHeadline } from './components/ProSlots.jsx';
import { Counter, Lightbox, PhotoGrid, VideoCard } from './components/Media.jsx';
import {
  CONTACT,
  EXPERIENCE,
  FEATURE,
  FILMS,
  INQUIRY_TYPES,
  PHOTO_SETS,
  PROCESS,
  PROFILE,
  SELECTS,
  SERVICES,
  STATS,
  TOOLKIT
} from './data.js';
import './App.css';

// three.js is heavy, so the lanyard loads in its own chunk
const Lanyard = lazy(() => import('./components/Lanyard/Lanyard.jsx'));

const GOLD = { deep: '#8a6a1f', mid: '#b48a2c', light: '#d9b75e' };

const NAV = [
  ['About', '#about'],
  ['Films', '#films'],
  ['Photos', '#photos'],
  ['Experience', '#experience'],
  ['Services', '#services'],
  ['Inquire', '#inquire']
];

const useMediaQuery = query => {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatch(list.matches);
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return match;
};

const Wordmark = () => (
  <a href="#top" className="wordmark" aria-label="Flicks_Focused, back to top">
    Flicks<span className="gold-text">_</span>Focused
  </a>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className="site-header" data-scrolled={scrolled ? '' : undefined} data-open={open ? '' : undefined}>
      <Wordmark />
      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(value => !value)}
      >
        <span className="sr-only">Menu</span>
        <i />
        <i />
      </button>
      <nav id="site-nav" className="site-nav" aria-label="Main">
        {NAV.map(([label, href]) => (
          <a
            key={href}
            href={href}
            className={href === '#inquire' ? 'btn btn--gold btn--small' : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
};

const Hero = () => (
  <section className="hero" id="top">
    <div className="hero__waves" aria-hidden="true">
      <LineWaves
        color1="#b48a2c"
        color2="#e3c477"
        color3="#8a6a1f"
        lightMode
        speed={0.22}
        lineCount={54}
        lineWidth={1.1}
        glow={0.4}
        highlight={0.85}
        warpIntensity={0.9}
        rotation={-24}
        edgeFade={0.35}
        opacity={0.75}
        mouseInfluence={1.4}
      />
    </div>
    <div className="hero__inner">
      <div className="hero__copy">
        <p className="eyebrow">
          {PROFILE.role} <span className="dot" /> Founder, {PROFILE.business}
        </p>
        <h1 className="display hero__name">
          {PROFILE.first}
          <br />
          <em className="gold-text">{PROFILE.last}</em>
        </h1>
        <p className="lede">{PROFILE.intro}</p>
        <div className="hero__actions">
          <a href="#films" className="btn btn--gold">
            Watch the films
          </a>
          <a href="#inquire" className="btn btn--ghost">
            Book a shoot
          </a>
        </div>
      </div>
      <ShardImage
        className="hero__shards"
        src="/photos/work/skillsusa-03.jpg"
        alt="A camera operator filming under a stage spotlight, the photo broken into shards rejoined with gold"
      />
    </div>
    <ul className="hero__events" aria-label="What I make">
      {['Short films', 'Hype videos', 'Promos', 'Live broadcast', 'Prom & portraits', 'Sports', 'Events'].map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>
);

const SectionHead = ({ index, kicker, title, children }) => (
  <Reveal className="section-head">
    <p className="eyebrow">
      <span className="gold-text">{index}</span> {kicker}
    </p>
    <h2 className="display display--md">{title}</h2>
    {children ? <p className="lede">{children}</p> : null}
  </Reveal>
);

const About = () => (
  <section className="section about" id="about">
    <div className="about__inner">
      <ShardImage className="about__portrait" layout="bottom" src="/photos/about-portrait.jpg" alt="Supreet holding a Canon camera, a self-portrait in a mirror" />
      <div className="about__copy">
        <SectionHead index="I." kicker="About" title={<>Hi, I'm <em>{PROFILE.first}</em>.</>} />
        <Reveal>
          {PROFILE.about.map(paragraph => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </Reveal>
        <Reveal className="about__links" delay={100}>
          <a href={CONTACT.youtube} target="_blank" rel="noreferrer">YouTube</a>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={CONTACT.engineering} target="_blank" rel="noreferrer">Engineering portfolio</a>
        </Reveal>
      </div>
    </div>
    <ul className="stats">
      {STATS.map((stat, index) => (
        <Reveal as="li" key={stat.label} delay={index * 90}>
          <strong className="gold-text">
            <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
          </strong>
          <span>{stat.label}</span>
        </Reveal>
      ))}
    </ul>
  </section>
);

const Selects = () => {
  const small = useMediaQuery('(max-width: 720px)');
  return (
    <section className="section work" id="selects" aria-label="Selected frames">
      <SectionHead index="II." kicker="Selected frames" title={<>Stories, frame <em>by</em> frame</>}>
        Drag or swipe through, or use the arrow keys. Every set is below.
      </SectionHead>
      <div className="work__carousel">
        <FlexCarousel
          items={SELECTS}
          preset="liquid"
          intro="rise"
          fit={small ? 'portrait' : 'natural'}
          cardHeight={small ? 0.58 : 0.62}
          gap={small ? 10 : 18}
          radius={4}
          squeeze={0.15}
          dispersion={0.12}
          bend={small ? 0.18 : 0.28}
          focusOnClick
          captions
          captureWheel={false}
        />
      </div>
    </section>
  );
};

const Films = () => (
  <section className="section films" id="films">
    <SectionHead index="III." kicker="Films" title={<>Directed, shot <em>&amp;</em> cut</>}>
      Every film here carries my credit. Press play on any of them.
    </SectionHead>
    {FILMS.map((project, pIndex) => (
      <article className="project" key={project.id} id={`film-${project.id}`}>
        <Reveal className="project__head">
          <span className="project__num gold-text">{project.num}</span>
          <div>
            <p className="project__meta">
              {project.kind} · {project.year}
            </p>
            <h3>{project.title}</h3>
            <p className="project__role">{project.role}</p>
          </div>
          <p className="project__summary">{project.summary}</p>
        </Reveal>
        <div className={`project__films project__films--${project.films.length > 4 ? 'many' : project.films.length}`}>
          {project.films.map((film, index) => (
            <Reveal key={film.id} delay={(index % 4) * 80}>
              <VideoCard film={film} large={pIndex === 0 && index === 0} />
            </Reveal>
          ))}
        </div>
        {pIndex < FILMS.length - 1 ? <Seam variant={pIndex} className="project__seam" /> : null}
      </article>
    ))}
    <Reveal className="feature">
      <p className="eyebrow">Featured in</p>
      <div className="feature__inner">
        <VideoCard film={{ ...FEATURE, genre: 'Melissa Schools', length: '1:00' }} />
        <p>{FEATURE.note}</p>
      </div>
    </Reveal>
  </section>
);

const LookCloser = () => {
  const small = useMediaQuery('(max-width: 720px)');
  return (
    <section className="look-closer" aria-label="Frame by frame">
      <FluidGlass
        text={'Frame\nby frame.'}
        textColor="#a17a26"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight={500}
        shape="lens"
        shapes={['lens', 'blob', 'diamond', 'pill']}
        size={small ? 170 : 260}
        refraction={1.1}
        dispersion={0.25}
        color="#e3c477"
        tint={0.18}
        reflection={0.9}
        shadow={0.35}
        interaction="follow"
      />
      <p className="look-closer__hint">Move your cursor over the words. Click to reshape the glass.</p>
    </section>
  );
};

const Photos = () => {
  const [open, setOpen] = useState(null); // { set, index }
  const close = useCallback(() => setOpen(null), []);
  const setIndex = useCallback(index => setOpen(value => (value ? { ...value, index } : value)), []);
  return (
    <section className="section photos" id="photos">
      <SectionHead index="IV." kicker="Photography" title={<>Twelve sets, <em>one</em> eye</>}>
        Proms, portraits, sports, night meets and the road. Click any frame to view it full size.
      </SectionHead>
      <nav className="set-jump" aria-label="Photo sets">
        {PHOTO_SETS.map(set => (
          <a key={set.id} href={`#set-${set.id}`}>
            <span className="gold-text">{set.num}</span> {set.title}
          </a>
        ))}
      </nav>
      {PHOTO_SETS.map(set => (
        <article className="project photo-set" key={set.id} id={`set-${set.id}`}>
          <Reveal className="project__head">
            <span className="project__num gold-text">{set.num}</span>
            <div>
              <p className="project__meta">
                {set.photos.length} frames · {set.camera}
              </p>
              <h3>{set.title}</h3>
            </div>
            <p className="project__summary">{set.note}</p>
          </Reveal>
          <PhotoGrid photos={set.photos} onOpen={index => setOpen({ set, index })} />
        </article>
      ))}
      <Lightbox set={open?.set} index={open?.index || 0} onClose={close} onIndex={setIndex} />
    </section>
  );
};

const Experience = () => {
  const small = useMediaQuery('(max-width: 900px)');
  return (
    <section className="section experience" id="experience">
      <div className="experience__inner">
        <div className="experience__copy">
          <SectionHead index="V." kicker="Experience" title="Behind the camera" />
          <ol className="timeline">
            {EXPERIENCE.map((job, index) => (
              <Reveal as="li" key={job.role} delay={index * 100}>
                <p className="timeline__when">{job.when}</p>
                <h3>
                  {job.role} <span>· {job.org}</span>
                </h3>
                <ul>
                  {job.points.map(point => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
          <Reveal className="toolkit" delay={120}>
            {TOOLKIT.map(group => (
              <div key={group.label}>
                <p className="eyebrow">{group.label}</p>
                <ul>
                  {group.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
        <div className="about__lanyard" aria-label="Flicks_Focused crew pass. Drag it, or click to flip it over.">
          <Suspense fallback={null}>
            <Lanyard
              frontImage="/badge-front.svg"
              backImage="/badge-back.svg"
              strapImage="/strap.svg"
              cardColor="#fdfbf6"
              metal="gold"
              finish="glossy"
              size={small ? 0.62 : 0.56}
              strapLength={0.42}
              breeze={0.35}
            />
          </Suspense>
          <p className="about__hint">Grab the pass. Click it to flip.</p>
        </div>
      </div>
    </section>
  );
};

const Services = () => (
  <section className="section services" id="services">
    <SectionHead index="VI." kicker="Work with me" title="Hire Flicks_Focused">
      Photo, film and the planning that holds them together. Hover or tap a row.
    </SectionHead>
    <div className="services__menu">
      <FlowingMenu
        items={SERVICES}
        speed={50}
        stretch={0.5}
        magnet={0.2}
        textColor="#1d1a15"
        bgColor="transparent"
        marqueeBgColor="#c29a45"
        marqueeTextColor="#fffdf7"
        borderColor="rgba(180, 138, 44, 0.35)"
        showIndex
        showArrow
        imageShape="pill"
      />
    </div>
    <div className="services__grid">
      {SERVICES.map((service, index) => (
        <Reveal as="article" className="service-card" key={service.title} delay={index * 120}>
          <Crack
            className="service-card__crack"
            points={[[78, 0], [64, 34], [96, 58], [100, 64]]}
            seed={index * 7 + 3}
            width={2.2}
            size={[100, 100]}
          />
          <span className="service-card__num gold-text">{service.num}</span>
          <h3>{service.title}</h3>
          <p>{service.body}</p>
          <ul>
            {service.points.map(point => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  </section>
);

const PROCESS_PAGES = [
  ['prom-garden', 'your-prom/garden'],
  ['golden', 'your-session/golden-hour'],
  ['football', 'team-media/media-day'],
  ['prom-blue', 'your-prom/blue-hour']
];

const Process = () => (
  <section className="section process" id="process">
    <div className="process__inner">
      <div className="process__copy">
        <SectionHead index="VII." kicker="How it works" title="Calm planning, honest pictures">
          Not sure how to pose? Good. You don't need to be "photogenic". You need a plan and someone who notices the
          small things.
        </SectionHead>
        <ol className="process__steps">
          {PROCESS.map((item, index) => (
            <Reveal as="li" key={item.step} delay={index * 110}>
              <span className="process__num gold-text">{item.step}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
      <Reveal className="process__window" delay={150}>
        <p className="process__caption">Your curated gallery, delivered</p>
        <GalleryWindow
          pages={PROCESS_PAGES.map(([id, path]) => {
            const set = PHOTO_SETS.find(s => s.id === id);
            return { url: `gallery.flicksfocused/${path}`, title: set.title, src: set.photos[0].src, alt: set.photos[0].alt };
          })}
          accentColor={GOLD.mid}
          theme="light"
          dots="mono"
        />
      </Reveal>
    </div>
  </section>
);

const Mission = () => (
  <section className="mission" aria-label="Mission">
    <Seam />
    <p className="eyebrow">The mission</p>
    <h2 className="mission__line">
      <VaporHeadline text="Your most meaningful moments, crafted frame by frame." />
    </h2>
    <Seam flip />
  </section>
);

const Inquire = () => {
  const [sent, setSent] = useState(false);
  const onSubmit = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || 'n/a'}`,
      `Project type: ${data.get('type')}`,
      `Date: ${data.get('date') || 'TBD'}`,
      `Location: ${data.get('location') || 'TBD'}`,
      `Services: ${data.getAll('services').join(', ') || 'Not sure yet'}`,
      '',
      String(data.get('message') || '')
    ];
    const subject = `Inquiry: ${data.get('type')} ${data.get('date') ? `on ${data.get('date')}` : ''}`.trim();
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    setSent(true);
  };
  return (
    <section className="section inquire" id="inquire">
      <div className="inquire__inner">
        <div className="inquire__copy">
          <SectionHead index="VIII." kicker="Business inquiry" title={<>Let's hold your <em className="gold-text">moment</em>.</>}>
            Tell me about your shoot, film or event and I'll reply with availability and a quote, usually within a day or two.
          </SectionHead>
          <ul className="inquire__direct">
            <li>
              <span>Email</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <span>Call or text</span>
              <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
            </li>
            <li>
              <span>Instagram</span>
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer">
                @flicks_focused
              </a>
            </li>
            <li>
              <span>YouTube</span>
              <a href={CONTACT.youtube} target="_blank" rel="noreferrer">
                @supreetsudharshana9320
              </a>
            </li>
          </ul>
        </div>
        <Reveal as="form" className="inquire__form" onSubmit={onSubmit} delay={120}>
          <label>
            <span>Your name</span>
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            <span>Phone (optional)</span>
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          <label>
            <span>Project type</span>
            <select name="type" defaultValue={INQUIRY_TYPES[0]}>
              {INQUIRY_TYPES.map(type => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Date</span>
            <input name="date" type="date" />
          </label>
          <label>
            <span>Location / venue</span>
            <input name="location" />
          </label>
          <fieldset className="inquire__services">
            <legend>I'm interested in</legend>
            {['Photography', 'Videography', 'Consultation'].map(service => (
              <label key={service} className="check">
                <input type="checkbox" name="services" value={service} />
                <span>{service}</span>
              </label>
            ))}
          </fieldset>
          <label className="inquire__message">
            <span>Tell me about it</span>
            <textarea name="message" rows={4} placeholder="What you have in mind, the vibe, must-have shots..." />
          </label>
          <button type="submit" className="btn btn--gold">
            Send inquiry
          </button>
          <p className="inquire__note" aria-live="polite">
            {sent
              ? 'Your email app should open with everything filled in. Just press send.'
              : 'This opens your email app with your answers filled in.'}
          </p>
        </Reveal>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="site-footer">
    <Seam />
    <div className="site-footer__inner">
      <Wordmark />
      <p>Supreet Sudharshana · Photography &amp; film · Melissa, TX</p>
      <p className="site-footer__small">© {new Date().getFullYear()} Flicks_Focused LLC (in formation)</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Seam />
        <About />
        <Selects />
        <Films />
        <LookCloser />
        <Photos />
        <Seam variant={1} />
        <Experience />
        <Services />
        <Process />
        <Mission />
        <Inquire />
      </main>
      <Footer />
    </>
  );
}
