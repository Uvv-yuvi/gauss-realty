'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { use, useEffect, useState } from 'react';
import { DEMO_TOURS } from '@/lib/demo-data';

const GaussianViewer = dynamic(() => import('@/components/GaussianViewer'), { ssr: false });

export default function TourPage({ params }: { params: Promise<{ id: string }> }) {
  // Next.js 15+ requires params to be unwrapped with `use()`
  const { id } = use(params);

  // Demo tours resolve synchronously — initialise state directly instead of
  // setting it inside an effect.
  const demo = DEMO_TOURS[id];
  const [property, setProperty] = useState<{ title: string; splat_url?: string } | null>(
    demo ? { title: demo.title, splat_url: demo.splatUrl } : null
  );
  const [loading,  setLoading]  = useState(!demo);

  useEffect(() => {
    if (demo) return;
    const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    fetch(`${API}/properties/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error('Property not found');
        return r.json();
      })
      .then((data) => { setProperty(data); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, [id, demo]);

  const splatUrl = property?.splat_url
    || 'https://superspl.at/s?id=20f257fe';

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#121110', display: 'flex', flexDirection: 'column' }}>

      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 60,
        background: 'rgba(18,17,16,0.9)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(255,255,255,0.09)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 1.5rem', gap: '1rem',
      }}>
        <Link href={`/property/${id}`} style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          color: 'rgba(255,255,255,0.6)', textDecoration: 'none',
          fontSize: '0.75rem', fontWeight: 650, letterSpacing: '0.1em', textTransform: 'uppercase',
          borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '0.15rem',
          transition: 'color 0.15s, border-color 0.15s',
        }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
        >← Exit tour</Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
            background: '#b4502e',
            boxShadow: '0 0 10px rgba(180,80,46,0.8)',
            animation: 'gauss-pulse 2.2s ease infinite',
          }} />
          <span className="serif" style={{
            color: 'rgba(255,255,255,0.92)', fontWeight: 500, fontSize: '1rem',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {property?.title || 'Virtual tour'}
          </span>
          <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            live scan
          </span>
        </div>

        <span style={{
          fontSize: '0.64rem', color: 'rgba(255,255,255,0.4)',
          letterSpacing: '0.12em', textTransform: 'uppercase', whiteSpace: 'nowrap',
        }}>
          SuperSplat · WebGL
        </span>
      </div>

      {/* ── Viewer ──────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, paddingTop: 60 }}>
        {!loading
          ? <GaussianViewer splatUrl={splatUrl} propertyTitle={property?.title} />
          : (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: 44, height: 44, margin: '0 auto 1.25rem',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderTopColor: 'rgba(255,255,255,0.75)',
                  borderRadius: '50%',
                  animation: 'gauss-spin 0.9s linear infinite',
                }} />
                <p className="serif" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', letterSpacing: '0.02em' }}>
                  Opening the scan…
                </p>
              </div>
            </div>
          )}
      </div>

      <style>{`
        @keyframes gauss-pulse { 0%,100%{opacity:1;} 50%{opacity:0.35;} }
        @keyframes gauss-spin  { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
