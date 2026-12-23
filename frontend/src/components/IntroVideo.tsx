'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import styles from './IntroVideo.module.css';

// Wide video on tablets and computers. A phone turned sideways keeps the tall one.
const WIDE = '(min-width: 768px) and (min-height: 500px)';
type Phase = 'cover' | 'loading' | 'playing' | 'error';

export function IntroVideo() {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState('');
  const [phase, setPhase] = useState<Phase>('cover');

  // Choose the file for this screen, and only when the section is getting close.
  useEffect(() => {
    const query = window.matchMedia(WIDE);
    let near = false;
    const choose = () => {
      if (!near || document.fullscreenElement) return;
      video.current?.pause();
      setPhase('cover');
      setSrc(query.matches ? '/videos/intro-desktop.mp4' : '/videos/intro-mobile.mp4');
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near = true;
        observer.disconnect();
        choose();
      },
      { rootMargin: '800px 0px' },
    );
    if (frame.current) observer.observe(frame.current);
    query.addEventListener('change', choose);
    return () => {
      observer.disconnect();
      query.removeEventListener('change', choose);
    };
  }, []);

  const warmUp = () => {
    if (video.current) video.current.preload = 'auto';
  };

  const play = () => {
    const el = video.current;
    if (!el || !src) return;
    setPhase('loading');
    if (el.error) el.load();
    el.play()
      .then(() => el.focus({ preventScroll: true }))
      .catch((error: DOMException) => {
        if (error.name !== 'AbortError') setPhase('error');
      });
  };

  return (
    <div ref={frame} className={styles.frame} data-phase={phase}>
      <video
        ref={video}
        className={styles.video}
        src={src || undefined}
        preload="metadata"
        playsInline
        controls={phase === 'playing'}
        aria-label="Goat Solutions introduction, 30 seconds, music and on-screen text"
        tabIndex={phase === 'playing' ? 0 : -1}
        onPlaying={() => setPhase('playing')}
        onEnded={() => {
          if (!document.fullscreenElement) setPhase('cover');
        }}
      />

      {/* The cover is plain HTML, so it is there from the first paint and the frame is never blank. */}
      <div className={styles.cover} inert={phase === 'playing'}>
        <img className={styles.ghost} src="/brand/goat-solutions-symbol-white.svg" alt="" width={900} height={900} />
        <img className={styles.logoWide} src="/brand/goat-solutions-logo-for-dark-backgrounds.svg" alt="" width={640} height={200} />
        <img className={styles.logoTall} src="/brand/goat-solutions-stacked-for-dark-backgrounds.svg" alt="" width={240} height={276} />
        <button
          type="button"
          className={styles.play}
          onClick={play}
          onPointerEnter={warmUp}
          onTouchStart={warmUp}
          aria-label="Play the 30 second introduction video"
        >
          <span className={styles.disc} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.9-6.8a.8.8 0 0 0 0-1.4L9.2 4.5A.8.8 0 0 0 8 5.2z" fill="currentColor" /></svg>
          </span>
          <span className={styles.label}>
            {phase === 'loading' ? 'Loading…' : phase === 'error' ? 'Could not load. Tap to try again' : 'Watch our intro · 0:30'}
          </span>
        </button>
      </div>
    </div>
  );
}
