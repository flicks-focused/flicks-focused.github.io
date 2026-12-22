import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from './Kintsugi/Kintsugi.jsx';

/** YouTube card that only loads the player when clicked (fast page, no tracking until play). */
export const VideoCard = ({ film, large = false }) => {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${film.id}/maxresdefault.jpg`);
  return (
    <figure className={`video-card${large ? ' video-card--large' : ''}`}>
      <div className="video-card__frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0&modestbranding=1`}
            title={film.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video-card__play" onClick={() => setPlaying(true)} aria-label={`Play ${film.title}`}>
            <img
              src={thumb}
              alt=""
              loading="lazy"
              onLoad={event => {
                // YouTube serves a 120px grey placeholder when maxres doesn't exist
                if (event.currentTarget.naturalWidth < 200 && !thumb.includes('hqdefault')) {
                  setThumb(`https://i.ytimg.com/vi/${film.id}/hqdefault.jpg`);
                }
              }}
              onError={() => setThumb(`https://i.ytimg.com/vi/${film.id}/hqdefault.jpg`)}
            />
            <span className="video-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            {film.length ? <span className="video-card__len">{film.length}</span> : null}
          </button>
        )}
      </div>
      <figcaption>
        <strong>{film.title}</strong>
        <span>
          {film.genre}
          {film.note ? <> · {film.note}</> : null}
        </span>
      </figcaption>
    </figure>
  );
};

/** Counts up to a value once it scrolls into view. */
export const Counter = ({ value, prefix = '', suffix = '' }) => {
  const [ref, inView] = useInView(0.5);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShown(value);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start) / 1400);
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <span ref={ref}>
      {prefix}
      {shown.toLocaleString('en-US')}
      {suffix}
    </span>
  );
};

/** Masonry photo set; clicking a frame opens the lightbox at that photo. */
export const PhotoGrid = ({ photos, onOpen }) => (
  <div className="photo-grid">
    {photos.map((photo, index) => (
      <button
        type="button"
        key={photo.src}
        className="photo-grid__item"
        style={{ '--a': photo.w / photo.h, aspectRatio: `${photo.w} / ${photo.h}` }}
        onClick={() => onOpen(index)}
        aria-label={`Open ${photo.alt}`}
      >
        <img src={photo.thumb} alt={photo.alt} loading="lazy" decoding="async" width={photo.w} height={photo.h} />
      </button>
    ))}
  </div>
);

/** Full-screen viewer with arrow keys, swipe and Escape. */
export const Lightbox = ({ set, index, onClose, onIndex }) => {
  const closeRef = useRef(null);
  const touch = useRef(null);
  const count = set?.photos.length || 0;
  const go = useCallback(step => onIndex((index + step + count) % count), [index, count, onIndex]);
  useEffect(() => {
    if (!set) return undefined;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const onKey = event => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      previous?.focus?.();
    };
  }, [set, go, onClose]);
  if (!set) return null;
  const photo = set.photos[index];
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${set.title}, photo ${index + 1} of ${count}`}
      onClick={event => event.target === event.currentTarget && onClose()}
      onTouchStart={event => {
        touch.current = event.touches[0].clientX;
      }}
      onTouchEnd={event => {
        if (touch.current == null) return;
        const dx = event.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <img key={photo.src} src={photo.src} alt={photo.alt} className="lightbox__img" />
      <div className="lightbox__bar">
        <span>
          {set.title} <em>
            {index + 1} / {count}
          </em>
        </span>
        <div>
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo">
            ←
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo">
            →
          </button>
          <button type="button" ref={closeRef} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
};
