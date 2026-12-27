"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Hero({ headline, text, videoUrl }: { headline: string; text: string; videoUrl?: string }) {
  const reduce = useReducedMotion();
  const [useVideo, setUseVideo] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const small = window.matchMedia("(max-width: 767px)").matches;
    const saver = (navigator as any).connection?.saveData;
    setUseVideo(Boolean(videoUrl) && !reduce && !small && !saver);
  }, [videoUrl, reduce]);
  const fade = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const } });
  return (
    <section className="relative min-h-[100svh] flex items-end md:items-center bg-charcoal text-ivory on-dark overflow-hidden">
      <picture className="absolute inset-0">
        <source media="(max-width: 767px)" srcSet="/media/hero-poster-mobile.jpg" />
        <img src="/media/hero-poster.jpg" alt="" className="h-full w-full object-cover" fetchPriority="high" />
      </picture>
      {useVideo && videoUrl && <video ref={ref} className="absolute inset-0 h-full w-full object-cover" src={videoUrl} poster="/media/hero-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-hidden />}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/25 md:bg-gradient-to-r md:from-charcoal/90 md:via-charcoal/45 md:to-transparent" />
      <div className="container-x relative pb-20 pt-40 md:py-32">
        <motion.p {...fade(0.1)} className="eyebrow mb-6">AI Video Adverts · Social Media · Ads Management</motion.p>
        <motion.h1 {...fade(0.2)} className="text-[3.1rem] sm:text-7xl md:text-[5.8rem] max-w-3xl leading-[0.95]">{headline}</motion.h1>
        <motion.p {...fade(0.35)} className="mt-7 max-w-xl text-lg md:text-xl text-ivory/85 leading-relaxed">{text}</motion.p>
        <motion.div {...fade(0.5)} className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link href="/services" data-track="cta_explore_services" className="btn btn-primary">Explore Our Services</Link>
          <Link href="/quote" data-track="cta_start_project" className="btn btn-ghost">Start Your Project</Link>
        </motion.div>
        <motion.p {...fade(0.65)} className="mt-10 text-sm tracking-wide text-ivory/70">Based in North West. Working online with businesses across South Africa.</motion.p>
      </div>
    </section>
  );
}
