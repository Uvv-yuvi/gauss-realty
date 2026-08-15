'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav
      id="navbar"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(247,244,238,0.92)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--rule)',
      }}
    >
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.85rem 2rem',
        gap: '1.5rem',
      }}>
        {/* Wordmark */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <span style={{
            width: 30, height: 30,
            background: 'var(--ink)',
            color: 'var(--paper)',
            borderRadius: 2,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--serif)', fontWeight: 600, fontSize: '1.05rem',
          }}>G</span>
          <span style={{
            fontFamily: 'var(--serif)',
            fontWeight: 600, fontSize: '1.15rem', letterSpacing: '-0.01em',
            color: 'var(--ink)',
          }}>Gauss Realty</span>
        </Link>

        {/* Section links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.25rem' }} className="hidden md:flex">
          {[
            { label: 'The listings', href: '/#listings' },
            { label: 'How it works', href: '/#how' },
            { label: 'For agents',   href: '/admin' },
          ].map((item) => (
            <Link key={item.label} href={item.href} style={{
              color: 'var(--ink-soft)',
              textDecoration: 'none',
              fontSize: '0.72rem',
              fontWeight: 650,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              transition: 'color 0.15s',
              borderBottom: '1px solid transparent',
              paddingBottom: '0.15rem',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--ink)'; e.currentTarget.style.borderColor = 'var(--rule-dark)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--ink-soft)'; e.currentTarget.style.borderColor = 'transparent'; }}
            >{item.label}</Link>
          ))}
        </div>

        <Link href="/admin" className="btn-primary" style={{ fontSize: '0.75rem', padding: '0.55rem 1.1rem' }}>
          List a property
        </Link>
      </div>
    </nav>
  );
}
