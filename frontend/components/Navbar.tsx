'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      id="navbar"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(10,10,15,0.85)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 2rem',
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg, #6c63ff, #c471ed)',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: '1rem', color: 'white',
          }}>G</span>
          <span style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700, fontSize: '1.25rem', color: 'white', letterSpacing: '-0.02em',
          }}>Gauss<span className="gradient-text">Realty</span></span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="hidden md:flex">
          {[
            { label: 'Properties', href: '/' },
            { label: 'Virtual Tours', href: '/' },
            { label: 'About', href: '/' },
          ].map((item) => (
            <Link key={item.href + item.label} href={item.href} style={{
              color: 'rgba(255,255,255,0.65)',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'color 0.2s',
            }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'white')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
            >{item.label}</Link>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link href="/admin" className="btn-primary" style={{ textDecoration: 'none', fontSize: '0.875rem', padding: '0.6rem 1.25rem' }}>
            <span>Agent Dashboard</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
