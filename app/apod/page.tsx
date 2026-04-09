'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface APODItem {
  date: string;
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: string;
  copyright?: string;
}

export default function APODPage() {
  const [items, setItems] = useState<APODItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<APODItem | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        // Fetch last 9 APODs
        const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&count=9`);
        if (!res.ok) throw new Error('API error');
        const data = await res.json();
        // Only keep image type
        const images = data.filter((d: APODItem) => d.media_type === 'image');
        setItems(images);
      } catch (e) {
        setError('NASA API rate limit reached with DEMO_KEY. Add your free key at api.nasa.gov');
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 z-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-[0.6rem] tracking-[6px] uppercase text-cyan-400 mb-4">// NASA Official API</p>
          <h1 className="font-orbitron text-4xl md:text-5xl font-black text-white mb-4">
            APOD{' '}
            <span style={{ background: 'linear-gradient(135deg, var(--cyan), var(--gold))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Gallery
            </span>
          </h1>
          <p className="text-[0.8rem] text-cosmos-muted max-w-lg mx-auto leading-8">
            NASA's Astronomy Picture of the Day — curated daily by professional astronomers since 1995.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-ping" />
              <div className="absolute inset-2 rounded-full border border-cyan-400/50 animate-ping" style={{ animationDelay: '0.3s' }} />
              <div className="absolute inset-4 rounded-full bg-cyan-400/20" />
            </div>
            <p className="text-[0.65rem] tracking-[3px] uppercase text-cosmos-muted">Fetching from NASA...</p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="max-w-lg mx-auto text-center py-16">
            <div className="p-8" style={{ background: 'var(--dark3)', border: '1px solid rgba(255,215,0,0.2)', borderLeft: '2px solid var(--gold)' }}>
              <p className="text-[0.6rem] tracking-[3px] uppercase text-yellow-400 mb-3">// API Notice</p>
              <p className="text-[0.78rem] text-cosmos-muted leading-7">{error}</p>
              <a
                href="https://api.nasa.gov"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block font-orbitron text-[0.58rem] tracking-[2px] uppercase text-cyan-400 border border-cyan-400/30 px-5 py-2 hover:bg-cyan-400/10 transition-all duration-300 clip-hex"
              >
                Get Free API Key →
              </a>
            </div>
          </div>
        )}

        {/* Gallery Grid */}
        {!loading && items.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={item.date}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="break-inside-avoid relative group cursor-pointer overflow-hidden"
                style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                onClick={() => setSelected(item)}
              >
                <div className="relative overflow-hidden" style={{ background: 'var(--dark3)' }}>
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cosmos-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-[0.55rem] tracking-[2px] uppercase text-yellow-400 mb-1">{item.date}</p>
                    <h3 className="font-orbitron text-xs font-bold text-white leading-snug line-clamp-2">{item.title}</h3>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-7 h-7 rounded-full bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center">
                      <span className="text-cyan-400 text-xs">+</span>
                    </div>
                  </div>
                </div>
                <div className="p-4" style={{ background: 'var(--dark3)' }}>
                  <p className="text-[0.55rem] tracking-[2px] uppercase text-yellow-400 mb-1">{item.date}</p>
                  <h3 className="font-orbitron text-xs font-bold text-white leading-snug">{item.title}</h3>
                  {item.copyright && (
                    <p className="mt-1 text-[0.52rem] text-cosmos-muted">© {item.copyright}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40"
                style={{ background: 'rgba(2,5,16,0.93)', backdropFilter: 'blur(12px)' }}
                onClick={() => setSelected(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', damping: 24, stiffness: 280 }}
                className="fixed inset-4 md:inset-12 z-50 overflow-auto"
                style={{ maxWidth: 1000, margin: 'auto' }}
              >
                <div style={{ background: 'var(--dark2)', border: '1px solid rgba(0,207,255,0.2)' }}>
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 text-cosmos-muted hover:text-white transition-colors text-lg w-9 h-9 flex items-center justify-center z-10"
                    style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'var(--dark)' }}
                  >
                    ×
                  </button>
                  <img src={selected.hdurl || selected.url} alt={selected.title} className="w-full max-h-96 object-cover object-center" />
                  <div className="p-8">
                    <p className="text-[0.55rem] tracking-[3px] uppercase text-yellow-400 mb-2">{selected.date}</p>
                    <h2 className="font-orbitron text-xl md:text-2xl font-bold text-white mb-4 leading-snug">{selected.title}</h2>
                    <p className="text-[0.78rem] text-cosmos-muted leading-8">{selected.explanation}</p>
                    {selected.copyright && (
                      <p className="mt-4 text-[0.6rem] text-cosmos-muted">Image Credit: {selected.copyright}</p>
                    )}
                    <a
                      href={selected.hdurl || selected.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-block font-orbitron text-[0.58rem] tracking-[2px] uppercase text-cyan-400 border border-cyan-400/30 px-5 py-2 hover:bg-cyan-400/10 transition-all duration-300 clip-hex"
                    >
                      View HD Image →
                    </a>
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
