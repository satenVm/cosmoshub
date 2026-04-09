'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface ISSData {
  latitude: number;
  longitude: number;
  altitude: number;
  velocity: number;
  timestamp: number;
  visibility: string;
}

interface TrailPoint {
  x: number;
  y: number;
}

export default function ISSPage() {
  const [data, setData] = useState<ISSData | null>(null);
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout>();

  const latLonToXY = (lat: number, lon: number) => ({
    x: ((lon + 180) / 360) * 100,
    y: ((90 - lat) / 180) * 100,
  });

  const fetchISS = async () => {
    try {
      const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
      const d = await res.json();
      setData(d);
      setError(false);
      const pos = latLonToXY(d.latitude, d.longitude);
      setTrail((prev) => [...prev.slice(-30), pos]);
    } catch {
      setError(true);
      // Simulate movement
      const t = Date.now() / 1000;
      const lat = Math.sin(t * 0.01) * 51.6;
      const lon = ((t * 0.4) % 360) - 180;
      const simData = { latitude: lat, longitude: lon, altitude: 408, velocity: 27600, timestamp: t, visibility: 'daylight' };
      setData(simData);
      const pos = latLonToXY(lat, lon);
      setTrail((prev) => [...prev.slice(-30), pos]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchISS();
    intervalRef.current = setInterval(fetchISS, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const issPos = data ? latLonToXY(data.latitude, data.longitude) : { x: 50, y: 50 };

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 z-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-[0.6rem] tracking-[6px] uppercase text-cyan-400 mb-4">// Live Tracking</p>
          <h1 className="font-orbitron text-4xl md:text-5xl font-black text-white mb-4">
            ISS{' '}
            <span style={{ background: 'linear-gradient(135deg, var(--cyan), var(--gold))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Position
            </span>
          </h1>
          <p className="text-[0.8rem] text-cosmos-muted max-w-lg mx-auto leading-8">
            Real-time International Space Station location. Updated every 5 seconds.
            {error && <span className="text-yellow-400"> (Simulated — API unavailable)</span>}
          </p>
        </motion.div>

        {/* Live indicator */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="relative flex w-2 h-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span className="text-[0.6rem] tracking-[3px] uppercase text-cyan-400">Live — Updates Every 5s</span>
        </div>

        {/* Main layout */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">

          {/* World Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 relative overflow-hidden"
            style={{ background: 'var(--dark3)', border: '1px solid rgba(0,207,255,0.15)', minHeight: 320 }}
          >
            {/* SVG World map */}
            <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet">
              {/* Grid */}
              {[100, 200, 300].map((y) => <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="rgba(0,207,255,0.15)" strokeWidth="0.5" strokeDasharray="4,4" />)}
              {[200, 400, 600].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="400" stroke="rgba(0,207,255,0.15)" strokeWidth="0.5" strokeDasharray="4,4" />)}
              {/* Equator */}
              <line x1="0" y1="200" x2="800" y2="200" stroke="rgba(0,207,255,0.3)" strokeWidth="0.5" />
              <line x1="400" y1="0" x2="400" y2="400" stroke="rgba(0,207,255,0.2)" strokeWidth="0.5" />
              {/* ISS orbital inclination bands (51.6°) */}
              <rect x="0" y="85" width="800" height="230" fill="rgba(0,207,255,0.03)" />
              {/* Simplified continents */}
              <path d="M100,80 L185,68 L205,92 L215,135 L195,165 L155,175 L122,155 L88,125 Z" fill="rgba(0,207,255,0.12)" stroke="rgba(0,207,255,0.25)" strokeWidth="0.8" />
              <path d="M158,178 L202,172 L218,205 L212,265 L188,295 L158,275 L145,235 L148,195 Z" fill="rgba(0,207,255,0.1)" stroke="rgba(0,207,255,0.25)" strokeWidth="0.8" />
              <path d="M358,68 L422,63 L444,82 L432,114 L402,118 L368,104 Z" fill="rgba(0,207,255,0.12)" stroke="rgba(0,207,255,0.25)" strokeWidth="0.8" />
              <path d="M368,122 L432,118 L452,155 L447,225 L412,255 L375,235 L358,185 L352,145 Z" fill="rgba(0,207,255,0.1)" stroke="rgba(0,207,255,0.25)" strokeWidth="0.8" />
              <path d="M438,58 L622,53 L652,82 L642,134 L582,152 L498,142 L458,122 L438,92 Z" fill="rgba(0,207,255,0.12)" stroke="rgba(0,207,255,0.25)" strokeWidth="0.8" />
              <path d="M578,202 L652,192 L672,222 L662,262 L622,272 L578,252 Z" fill="rgba(0,207,255,0.1)" stroke="rgba(0,207,255,0.25)" strokeWidth="0.8" />
              <path d="M38,305 L192,300 L195,350 L42,352 Z" fill="rgba(0,207,255,0.08)" stroke="rgba(0,207,255,0.2)" strokeWidth="0.8" />
            </svg>

            {/* ISS Trail */}
            {trail.length > 1 && (
              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                <polyline
                  points={trail.map((p) => `${p.x}%,${p.y}%`).join(' ')}
                  fill="none"
                  stroke="rgba(0,207,255,0.3)"
                  strokeWidth="1"
                  strokeDasharray="3,3"
                />
                {trail.slice(0, -1).map((p, i) => (
                  <circle key={i} cx={`${p.x}%`} cy={`${p.y}%`} r="2" fill={`rgba(0,207,255,${0.1 + (i / trail.length) * 0.3})`} />
                ))}
              </svg>
            )}

            {/* ISS Dot */}
            {!loading && (
              <div
                className="absolute z-10"
                style={{ left: `${issPos.x}%`, top: `${issPos.y}%`, transition: 'left 4s ease, top 4s ease' }}
              >
                {/* Pulse rings */}
                <div className="absolute rounded-full border border-cyan-400/50 animate-ping" style={{ width: 24, height: 24, top: -12, left: -12 }} />
                <div className="absolute rounded-full border border-cyan-400/30 animate-ping" style={{ width: 36, height: 36, top: -18, left: -18, animationDelay: '0.5s' }} />
                {/* ISS dot */}
                <div className="absolute rounded-full bg-cyan-400" style={{ width: 10, height: 10, top: -5, left: -5, boxShadow: '0 0 12px rgba(0,207,255,0.8)' }} />
                {/* Label */}
                <div className="absolute text-[0.5rem] font-orbitron text-cyan-400 tracking-wider whitespace-nowrap" style={{ top: -22, left: -8 }}>ISS</div>
              </div>
            )}

            {/* Corner label */}
            <div className="absolute top-3 left-3 text-[0.5rem] tracking-[2px] uppercase text-cosmos-muted">World View</div>
            <div className="absolute top-3 right-3 text-[0.5rem] tracking-[2px] uppercase" style={{ color: 'rgba(0,207,255,0.5)' }}>
              Orbital Inclination: 51.6°
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-3"
          >
            {[
              { label: 'Latitude', value: data ? `${data.latitude.toFixed(4)}°` : '—', color: 'var(--cyan)', border: 'rgba(0,207,255,0.3)' },
              { label: 'Longitude', value: data ? `${data.longitude.toFixed(4)}°` : '—', color: 'var(--cyan)', border: 'rgba(0,207,255,0.3)' },
              { label: 'Altitude', value: data ? `${Math.round(data.altitude)} km` : '—', color: 'var(--gold)', border: 'rgba(255,215,0,0.3)' },
              { label: 'Velocity', value: data ? `${Math.round(data.velocity).toLocaleString()} km/h` : '—', color: 'var(--gold)', border: 'rgba(255,215,0,0.3)' },
              { label: 'Visibility', value: data?.visibility || '—', color: '#7B2FBE', border: 'rgba(123,47,190,0.3)' },
            ].map((stat) => (
              <div key={stat.label} className="p-4" style={{ background: 'var(--dark3)', border: '1px solid rgba(0,207,255,0.08)', borderLeft: `2px solid ${stat.border}` }}>
                <p className="text-[0.52rem] tracking-[3px] uppercase text-cosmos-muted mb-1">// {stat.label}</p>
                <p className="font-orbitron text-sm font-bold" style={{ color: stat.color }}>{stat.value}</p>
              </div>
            ))}

            <div className="p-4 mt-auto" style={{ background: 'var(--dark3)', border: '1px solid rgba(0,207,255,0.08)' }}>
              <p className="text-[0.52rem] tracking-[3px] uppercase text-cosmos-muted mb-1">// Last Updated</p>
              <p className="text-xs text-white">{data ? new Date(data.timestamp * 1000).toLocaleTimeString() : '—'}</p>
            </div>
          </motion.div>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Orbits per day', value: '~15.5' },
            { label: 'Crew aboard', value: '7' },
            { label: 'In orbit since', value: 'Nov 2000' },
            { label: 'Orbit period', value: '~92 min' },
          ].map((info, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="p-5 text-center"
              style={{ background: 'var(--dark3)', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="font-orbitron text-lg font-bold text-cyan-400">{info.value}</div>
              <div className="text-[0.58rem] tracking-[1px] uppercase text-cosmos-muted mt-1">{info.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
