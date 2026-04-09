'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const TICKER_ITEMS = [
  'NASA APOD — Astronomy Picture of the Day',
  'ISS Orbiting at 408 km altitude',
  'James Webb Space Telescope — Active',
  'Perseverance Rover — Sol 1139',
  'Artemis Program — Moon Mission 2026',
  'Europa Clipper — En Route to Jupiter',
  'Voyager 1 — 24 Billion km from Earth',
  'Dragonfly Mission — Titan 2028',
];

const STATS = [
  { value: '27', label: 'Active Missions' },
  { value: '408km', label: 'ISS Altitude' },
  { value: '13.8B', label: 'Years Universe Age' },
  { value: '5,000+', label: 'Exoplanets Found' },
];

const NAV_CARDS = [
  { href: '/missions', label: 'Missions', desc: 'Track active NASA missions', color: 'var(--cyan)' },
  { href: '/planets', label: 'Planets', desc: 'Explore our solar system', color: 'var(--gold)' },
  { href: '/iss', label: 'ISS Tracker', desc: 'Real-time ISS position', color: '#7B2FBE' },
  { href: '/apod', label: 'APOD Gallery', desc: 'NASA photo of the day', color: 'var(--cyan)' },
  { href: '/solar-system', label: 'Solar System 3D', desc: 'Interactive 3D explorer', color: 'var(--gold)' },
];

export default function HomePage() {
  const nebulaRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [apod, setApod] = useState<any>(null);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 80]);

  // Nebula animation
  useEffect(() => {
    const canvas = nebulaRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let t = 0, raf: number;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);
    const draw = () => {
      t += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2, cy = canvas.height / 2;
      [
        { x: cx - 200 + Math.sin(t * 0.7) * 40, y: cy - 100 + Math.cos(t * 0.5) * 30, r: 320, c: 'rgba(123,47,190,0.09)' },
        { x: cx + 180 + Math.cos(t * 0.6) * 50, y: cy + 80 + Math.sin(t * 0.8) * 40, r: 260, c: 'rgba(0,207,255,0.07)' },
        { x: cx + Math.sin(t * 0.4) * 60, y: cy + 60 + Math.cos(t * 0.9) * 30, r: 220, c: 'rgba(255,100,50,0.05)' },
        { x: cx - 100 + Math.cos(t * 1.1) * 30, y: cy - 200 + Math.sin(t * 0.7) * 40, r: 180, c: 'rgba(255,215,0,0.04)' },
      ].forEach((b) => {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.c);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(raf); };
  }, []);

  // Fetch today's APOD
  useEffect(() => {
    fetch(`https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY`)
      .then((r) => r.json())
      .then(setApod)
      .catch(() => {});
  }, []);

  return (
    <div className="relative">
      {/* HERO */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <canvas ref={nebulaRef} className="absolute inset-0 w-full h-full z-0" />

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-[0.6rem] tracking-[6px] uppercase text-cyan-400 mb-6"
          >
            // NASA · Deep Space · Live Data
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-orbitron font-black leading-tight mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              background: 'linear-gradient(135deg, #fff 0%, var(--cyan) 50%, var(--gold) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Beyond Earth,<br />Into Infinity
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="text-[0.82rem] text-cosmos-muted leading-8 max-w-xl mx-auto mb-10 tracking-wide"
          >
            Real-time data from NASA's API. Track the ISS, explore active missions,
            discover today's astronomy picture, and journey through the solar system.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link href="/apod" className="font-orbitron text-[0.6rem] font-bold tracking-[3px] px-7 py-3 bg-cyan-400 text-black clip-hex hover:bg-yellow-400 transition-all duration-300 inline-block">
              START EXPLORING
            </Link>
            <Link href="/iss" className="font-orbitron text-[0.6rem] font-bold tracking-[3px] px-7 py-3 text-cyan-400 border border-cyan-400/40 clip-hex hover:bg-cyan-400/10 transition-all duration-300 inline-block">
              TRACK ISS
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-10 bg-gradient-to-b from-cyan-400 to-transparent animate-scroll-pulse" />
          <span className="text-[0.5rem] tracking-[4px] uppercase text-cosmos-muted">Scroll</span>
        </motion.div>
      </section>

      {/* TICKER */}
      <div className="relative z-10 overflow-hidden py-3" style={{ background: 'rgba(0,207,255,0.04)', borderTop: '1px solid rgba(0,207,255,0.12)', borderBottom: '1px solid rgba(0,207,255,0.12)' }}>
        <div className="flex animate-ticker whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-10 text-[0.6rem] tracking-[2px] uppercase text-cyan-400">
              <span className="w-1 h-1 rounded-full bg-yellow-400 flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="relative z-10 py-20 px-6" style={{ borderBottom: '1px solid rgba(0,207,255,0.08)' }}>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className="font-orbitron font-black text-3xl md:text-4xl" style={{ background: 'linear-gradient(135deg, var(--cyan), var(--gold))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {s.value}
              </div>
              <div className="text-[0.6rem] tracking-[2px] uppercase text-cosmos-muted mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* APOD PREVIEW */}
      {apod && (
        <section className="relative z-10 py-20 px-6" style={{ background: 'rgba(6,11,26,0.6)' }}>
          <div className="max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
              <p className="text-[0.6rem] tracking-[6px] uppercase text-cyan-400 mb-3">// NASA Official · Live Data</p>
              <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-white">Today's APOD</h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-0 border border-cyan-500/15 overflow-hidden"
            >
              <div className="relative min-h-72 bg-cosmos-dark3 overflow-hidden group">
                {apod.media_type === 'image' ? (
                  <img src={apod.url} alt={apod.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                      <circle cx="24" cy="24" r="22" stroke="var(--cyan)" strokeWidth="1.5" />
                      <path d="M19 16l14 8-14 8V16z" fill="var(--cyan)" />
                    </svg>
                    <p className="text-[0.65rem] text-cosmos-muted tracking-[2px]">VIDEO — CLICK TO WATCH</p>
                  </div>
                )}
              </div>
              <div className="p-8 md:p-10 bg-cosmos-dark3 flex flex-col justify-center">
                <p className="text-[0.55rem] tracking-[3px] uppercase text-yellow-400 mb-3">{apod.date}</p>
                <h3 className="font-orbitron text-lg font-bold text-white mb-4 leading-snug">{apod.title}</h3>
                <p className="text-[0.75rem] text-cosmos-muted leading-8 line-clamp-5">{apod.explanation}</p>
                <Link href="/apod" className="mt-6 inline-block font-orbitron text-[0.55rem] tracking-[2px] uppercase text-cyan-400 border border-cyan-400/30 px-5 py-2 hover:bg-cyan-400/10 transition-all duration-300 w-fit clip-hex">
                  View Full Gallery →
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* NAVIGATION CARDS */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-[0.6rem] tracking-[6px] uppercase text-cyan-400 mb-3">// Navigate</p>
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-white">Explore CosmosHub</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-cyan-500/10 border border-cyan-500/10">
            {NAV_CARDS.map((card, i) => (
              <motion.div
                key={card.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link href={card.href} className="block p-8 bg-cosmos-dark hover:bg-cosmos-dark3 transition-colors duration-300 group relative overflow-hidden h-full">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="w-2 h-2 rounded-full mb-4" style={{ background: card.color, boxShadow: `0 0 10px ${card.color}` }} />
                  <h3 className="font-orbitron text-sm font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">{card.label}</h3>
                  <p className="text-[0.7rem] text-cosmos-muted">{card.desc}</p>
                  <span className="absolute bottom-6 right-6 text-xs text-cosmos-muted group-hover:text-cyan-400 transition-colors duration-300 font-orbitron">→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
