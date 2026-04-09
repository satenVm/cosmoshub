'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/missions', label: 'Missions' },
  { href: '/planets', label: 'Planets' },
  { href: '/solar-system', label: 'Solar System' },
  { href: '/iss', label: 'ISS Tracker' },
  { href: '/apod', label: 'APOD Gallery' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
      style={{
        background: 'rgba(2,5,16,0.75)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0,207,255,0.12)',
      }}
    >
      {/* Logo */}
      <Link href="/" className="font-orbitron text-lg font-black tracking-[3px] text-cyan-400" style={{ textShadow: '0 0 20px rgba(0,207,255,0.5)' }}>
        COSMOS<span className="text-yellow-400">HUB</span>
      </Link>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-8 list-none">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="relative text-[0.65rem] tracking-[2px] uppercase transition-colors duration-300"
              style={{ color: pathname === link.href ? 'var(--cyan)' : 'var(--muted)' }}
            >
              {link.label}
              {pathname === link.href && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-px bg-cyan-400"
                  style={{ boxShadow: '0 0 8px rgba(0,207,255,0.8)' }}
                />
              )}
            </Link>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href="/apod"
        className="hidden md:block font-orbitron text-[0.6rem] font-bold tracking-[3px] px-5 py-2 text-black bg-cyan-400 clip-hex transition-all duration-300 hover:bg-yellow-400"
      >
        EXPLORE
      </Link>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={`block w-5 h-px bg-cyan-400 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block w-5 h-px bg-cyan-400 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-5 h-px bg-cyan-400 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 flex flex-col"
          style={{ background: 'rgba(2,5,16,0.97)', borderBottom: '1px solid rgba(0,207,255,0.15)' }}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-8 py-4 text-[0.65rem] tracking-[2px] uppercase border-b border-cyan-500/10"
              style={{ color: pathname === link.href ? 'var(--cyan)' : 'var(--muted)' }}
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
