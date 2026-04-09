'use client';

import { motion } from 'framer-motion';
import { MISSIONS } from '@/lib/nasa';

const STATUS_STYLES: Record<string, { label: string; color: string; border: string; bg: string }> = {
  active:   { label: 'Active',    color: 'var(--cyan)', border: 'rgba(0,207,255,0.3)',   bg: 'rgba(0,207,255,0.08)'   },
  planned:  { label: 'Planned',   color: 'var(--gold)', border: 'rgba(255,215,0,0.3)',   bg: 'rgba(255,215,0,0.08)'   },
  enroute:  { label: 'En Route',  color: '#7B2FBE',     border: 'rgba(123,47,190,0.3)',  bg: 'rgba(123,47,190,0.08)'  },
  complete: { label: 'Complete',  color: '#22C55E',     border: 'rgba(34,197,94,0.3)',   bg: 'rgba(34,197,94,0.08)'   },
};

export default function MissionsPage() {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 z-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[0.6rem] tracking-[6px] uppercase text-cyan-400 mb-4">// Current Operations</p>
          <h1 className="font-orbitron text-4xl md:text-5xl font-black text-white mb-4">
            NASA <span style={{ background: 'linear-gradient(135deg, var(--cyan), var(--gold))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Missions</span>
          </h1>
          <p className="text-[0.8rem] text-cosmos-muted max-w-xl mx-auto leading-8">
            Tracking humanity's reach into the cosmos — from Mars rovers to deep space observatories.
          </p>
        </motion.div>

        {/* Mission count bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex gap-6 justify-center mb-16 flex-wrap"
        >
          {Object.entries(STATUS_STYLES).slice(0, 3).map(([key, s]) => (
            <div key={key} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: s.color, boxShadow: `0 0 6px ${s.color}` }} />
              <span className="text-[0.6rem] tracking-[2px] uppercase" style={{ color: s.color }}>{s.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Missions grid */}
        <div className="grid md:grid-cols-2 gap-px bg-cyan-500/10 border border-cyan-500/10">
          {MISSIONS.map((mission, i) => {
            const st = STATUS_STYLES[mission.status] || STATUS_STYLES.active;
            return (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="relative bg-cosmos-dark p-8 overflow-hidden group"
                whileHover={{ backgroundColor: 'rgba(10,17,40,1)' }}
              >
                {/* Top sweep line on hover */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(135deg, rgba(0,207,255,0.02) 0%, transparent 100%)' }} />

                {/* Status badge */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-[0.55rem] tracking-[2px] uppercase px-3 py-1"
                    style={{ color: st.color, border: `1px solid ${st.border}`, background: st.bg }}
                  >
                    {st.label}
                  </span>
                  <span className="text-[0.6rem] text-cosmos-muted tracking-wide">{mission.agency}</span>
                </div>

                <h3 className="font-orbitron text-base font-bold text-white mb-1 leading-snug">{mission.name}</h3>
                <p className="text-[0.6rem] tracking-[2px] uppercase mb-4" style={{ color: st.color }}>
                  Target: {mission.target}
                </p>
                <p className="text-[0.73rem] text-cosmos-muted leading-7 mb-5">{mission.description}</p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-6">
                  {mission.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-[0.65rem] text-cosmos-muted">
                      <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: st.color }} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Progress */}
                <div>
                  <div className="flex justify-between text-[0.55rem] tracking-[1px] uppercase text-cosmos-muted mb-2">
                    <span>Mission Progress</span>
                    <span style={{ color: st.color }}>{mission.progress}%</span>
                  </div>
                  <div className="h-px bg-white/8 relative overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${mission.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                      className="absolute left-0 top-0 bottom-0"
                      style={{ background: st.color, boxShadow: `0 0 8px ${st.color}` }}
                    />
                  </div>
                </div>

                {/* Launch date */}
                <p className="mt-4 text-[0.55rem] tracking-[1px] text-cosmos-muted">
                  Launched: <span className="text-white">{mission.launched}</span>
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
