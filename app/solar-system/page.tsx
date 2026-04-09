'use client';

import { useRef, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

// Dynamically import 3D scene to avoid SSR issues
const SolarScene = dynamic(() => import('@/components/SolarScene'), { ssr: false, loading: () => <SceneLoader /> });

function SceneLoader() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-ping" />
        <div className="absolute inset-2 rounded-full border border-yellow-400/40 animate-ping" style={{ animationDelay: '0.4s' }} />
        <div className="absolute inset-4 rounded-full bg-yellow-400/10" />
      </div>
      <p className="text-[0.65rem] tracking-[3px] uppercase text-cosmos-muted">Rendering Solar System...</p>
    </div>
  );
}

const PLANET_INFO = [
  { name: 'Mercury', temp: '430°C day / -180°C night', fact: 'Smallest planet, no atmosphere' },
  { name: 'Venus', temp: '465°C avg', fact: 'Hottest planet despite not being closest to Sun' },
  { name: 'Earth', temp: '15°C avg', fact: 'Only known planet with life' },
  { name: 'Mars', temp: '-60°C avg', fact: 'Home to Olympus Mons, the tallest volcano' },
  { name: 'Jupiter', temp: '-110°C avg', fact: 'Great Red Spot storm has raged 350+ years' },
  { name: 'Saturn', temp: '-140°C avg', fact: 'Ring system spans 282,000 km' },
  { name: 'Uranus', temp: '-195°C avg', fact: 'Rotates on its side at 98° tilt' },
  { name: 'Neptune', temp: '-200°C avg', fact: 'Winds reach 2,100 km/h' },
];

export default function SolarSystemPage() {
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen pt-20 z-10">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center pt-8 pb-4 px-4 relative z-20">
        <p className="text-[0.6rem] tracking-[6px] uppercase text-cyan-400 mb-3">// Interactive 3D</p>
        <h1 className="font-orbitron text-3xl md:text-4xl font-black text-white">
          Solar System{' '}
          <span style={{ background: 'linear-gradient(135deg, var(--cyan), var(--gold))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Explorer
          </span>
        </h1>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-center gap-6 py-4 px-6 relative z-20 flex-wrap"
      >
        <div className="flex items-center gap-3">
          <span className="text-[0.58rem] tracking-[2px] uppercase text-cosmos-muted">Speed</span>
          <input
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-24 accent-cyan-400"
          />
          <span className="font-orbitron text-xs text-cyan-400 w-8">{speed.toFixed(1)}x</span>
        </div>

        <button
          onClick={() => setPaused(!paused)}
          className="font-orbitron text-[0.58rem] tracking-[2px] uppercase px-5 py-2 transition-all duration-300 clip-hex"
          style={{
            background: paused ? 'var(--cyan)' : 'transparent',
            color: paused ? '#000' : 'var(--cyan)',
            border: '1px solid rgba(0,207,255,0.4)',
          }}
        >
          {paused ? 'Resume' : 'Pause'}
        </button>

        <p className="text-[0.58rem] tracking-[1px] text-cosmos-muted hidden md:block">
          Drag to rotate · Scroll to zoom · Click a planet to focus
        </p>
      </motion.div>

      {/* 3D Canvas */}
      <div className="relative" style={{ height: '60vh', background: 'transparent' }}>
        <Suspense fallback={<SceneLoader />}>
          <SolarScene speed={speed} paused={paused} onSelectPlanet={setSelectedPlanet} />
        </Suspense>
      </div>

      {/* Selected planet info */}
      {selectedPlanet && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-6 mt-4 p-5 relative z-20"
          style={{ background: 'var(--dark3)', border: '1px solid rgba(0,207,255,0.2)', maxWidth: 500, margin: '1rem auto' }}
        >
          {(() => {
            const info = PLANET_INFO.find((p) => p.name === selectedPlanet);
            return info ? (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.55rem] tracking-[3px] uppercase text-cyan-400 mb-1">Selected Planet</p>
                  <h3 className="font-orbitron text-lg font-bold text-white mb-2">{info.name}</h3>
                  <p className="text-[0.65rem] text-cosmos-muted leading-6">Temperature: <span className="text-yellow-400">{info.temp}</span></p>
                  <p className="text-[0.65rem] text-cosmos-muted mt-1">{info.fact}</p>
                </div>
                <button onClick={() => setSelectedPlanet(null)} className="text-cosmos-muted hover:text-white text-lg flex-shrink-0">×</button>
              </div>
            ) : null;
          })()}
        </motion.div>
      )}

      {/* Planet legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="px-6 py-6 relative z-20"
      >
        <div className="max-w-4xl mx-auto grid grid-cols-4 md:grid-cols-8 gap-3 text-center">
          {PLANET_INFO.map((p, i) => (
            <button
              key={p.name}
              onClick={() => setSelectedPlanet(p.name)}
              className="p-3 transition-all duration-200 hover:scale-105"
              style={{
                background: selectedPlanet === p.name ? 'rgba(0,207,255,0.1)' : 'var(--dark3)',
                border: selectedPlanet === p.name ? '1px solid rgba(0,207,255,0.4)' : '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <p className="font-orbitron text-[0.55rem] font-bold text-white">{p.name}</p>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
