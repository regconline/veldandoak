"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function AdvertVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current, w = wrap.current;
    if (!v || !w || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(w);
    return () => io.disconnect();
  }, [reduce]);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) v.play().catch(() => {});
  };

  return (
    <section className="bg-charcoal text-ivory on-dark py-16 md:py-24" aria-label="VELD AND OAK advert">
      <div className="container-x">
        <div className="mb-8 text-center">
          <p className="eyebrow mb-3">Watch</p>
          <h2 className="text-3xl md:text-5xl">See what we do in 30 seconds.</h2>
        </div>
        <div ref={wrap} className="relative mx-auto max-w-5xl aspect-video bg-black shadow-2xl border border-white/10">
          <video
            ref={ref}
            className="h-full w-full"
            src="/media/veld-and-oak-advert.mp4"
            poster="/media/advert-poster.jpg"
            muted
            loop
            playsInline
            autoPlay={!reduce}
            preload="metadata"
            controls={Boolean(reduce)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="VELD AND OAK 30-second advert: photography, video production and content creation"
          />
          {!reduce && (
            <button
              onClick={toggleSound}
              data-track="advert_sound_toggle"
              className="absolute bottom-3 right-3 md:bottom-5 md:right-5 flex items-center gap-2 bg-charcoal/85 hover:bg-charcoal text-ivory px-4 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase border border-white/20"
              aria-pressed={!muted}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M4 9v6h4l5 4V5L8 9H4z" />
                {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" />}
              </svg>
              {muted ? "Sound on" : "Sound off"}
            </button>
          )}
          {!playing && !reduce && <span className="sr-only">Video is paused</span>}
        </div>
      </div>
    </section>
  );
}
