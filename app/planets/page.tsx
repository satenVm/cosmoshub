'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PLANETS } from '@/lib/nasa';

export default function PlanetsPage() {
  const [selected, setSelected] = useState<typeof PLANETS[0] | null>(null);

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 z-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-[0.6rem] tracking-[6px] uppercase text-cyan-400 mb-4">// Our Solar System</p>
          <h1 className="font-orbitron text-4xl md:text-5xl font-black text-white mb-4">
            Explore the{' '}
            <span style={{ background: 'linear-gradient(135deg, var(--cyan), var(--gold))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Planets
            </span>
          </h1>
          <p className="text-[0.8rem] text-cosmos-muted max-w-lg mx-auto leading-8">
            Eight worlds, each stranger and more beautiful than the last. Click any planet to explore.
          </p>
        </motion.div>

        {/* Planet Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {PLANETS.map((planet, i) => (
            <motion.button
              key={planet.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(planet)}
              className="relative p-6 text-center cursor-pointer group"
              style={{
                background: 'rgba(6,11,26,0.8)',
                border: '1px solid rgba(255,255,255,0.06)',
                transition: 'border-color 0.3s',
              }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ border: '1px solid rgba(0,207,255,0.25)', pointerEvents: 'none' }} />

              {/* Planet sphere */}
              <div className="relative mx-auto mb-4" style={{ width: 72, height: 72 }}>
                <div
                  className="w-full h-full rounded-full animate-float"
                  style={{
                    background: planet.gradient,
                    animationDelay: `${i * 0.5}s`,
                    boxShadow: planet.glow ? `0 0 20px ${planet.glow}` : 'none',
                  }}
                />
                {/* Saturn rings */}
                {planet.hasRings && (
                  <div
                    className="absolute"
                    style={{
                      top: '50%', left: '-16px',
                      width: 'calc(100% + 32px)', height: '10px',
                      borderRadius: '50%',
                      border: '2px solid rgba(212,184,150,0.45)',
                      transform: 'translateY(-50%) rotateX(75deg)',
                      pointerEvents: 'none',
                    }}
                  />
                )}
              </div>

              <h3 className="font-orbitron text-xs font-bold text-white mb-3">{planet.name}</h3>

              <div className="space-y-1">
                <p className="text-[0.58rem] text-cosmos-muted tracking-wide">
                  <span className="text-cyan-400">{planet.distance}</span> from Sun
                </p>
                <p className="text-[0.58rem] text-cosmos-muted tracking-wide">
                  <span className="text-yellow-400">{planet.moons}</span> {planet.moons === 1 ? 'moon' : 'moons'}
                </p>
              </div>

              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[0.55rem] tracking-[2px] uppercase text-cyan-400">Explore →</span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Detail Modal */}
        <AnimatePresence>
          {selected && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40"
                style={{ background: 'rgba(2,5,16,0.85)', backdropFilter: 'blur(10px)' }}
                onClick={() => setSelected(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 40 }}
                transition={{ type: 'spring', damping: 24, stiffness: 260 }}
                className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-2xl mx-auto"
                style={{ maxHeight: '90vh', overflowY: 'auto' }}
              >
                <div className="relative" style={{ background: 'var(--dark2)', border: '1px solid rgba(0,207,255,0.2)' }}>
                  {/* Close */}
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 text-cosmos-muted hover:text-white transition-colors text-lg font-light z-10 w-8 h-8 flex items-center justify-center"
                    style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    ×
                  </button>

                  <div className="p-8 md:p-10">
                    {/* Planet display */}
                    <div className="flex items-center gap-6 mb-8">
                      <div className="relative flex-shrink-0" style={{ width: 100, height: 100 }}>
                        <div
                          className="w-full h-full rounded-full"
                          style={{
                            background: selected.gradient,
                            boxShadow: selected.glow ? `0 0 30px ${selected.glow}` : 'none',
                          }}
                        />
                        {selected.hasRings && (
                          <div style={{
                            position: 'absolute', top: '50%', left: '-22px',
                            width: 'calc(100% + 44px)', height: '12px',
                            borderRadius: '50%', border: '2px solid rgba(212,184,150,0.45)',
                            transform: 'translateY(-50%) rotateX(75deg)', pointerEvents: 'none',
                          }} />
                        )}
                      </div>
                      <div>
                        <p className="text-[0.55rem] tracking-[4px] uppercase text-cyan-400 mb-1">Planet {PLANETS.indexOf(selected) + 1} of 8</p>
                        <h2 className="font-orbitron text-2xl md:text-3xl font-black text-white">{selected.name}</h2>
                      </div>
                    </div>

                    <p className="text-[0.78rem] text-cosmos-muted leading-8 mb-8">{selected.description}</p>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Distance from Sun', value: selected.distance },
                        { label: 'Moons', value: String(selected.moons) },
                        { label: 'Diameter', value: selected.diameter },
                        { label: 'Day Length', value: selected.dayLength },
                        { label: 'Year Length', value: selected.yearLength },
                        { label: 'Temperature', value: selected.temp },
                      ].map((stat) => (
                        <div key={stat.label} className="p-4" style={{ background: 'var(--dark3)', borderLeft: '2px solid rgba(0,207,255,0.3)' }}>
                          <p className="text-[0.55rem] tracking-[2px] uppercase text-cosmos-muted mb-1">{stat.label}</p>
                          <p className="font-orbitron text-sm font-bold text-cyan-400">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
