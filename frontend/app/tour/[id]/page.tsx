'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { use, useEffect, useState } from 'react';
import { DEMO_TOURS } from '@/lib/demo-data';

const GaussianViewer = dynamic(() => import('@/components/GaussianViewer'), { ssr: false });

export default function TourPage({ params }: { params: Promise<{ id: string }> }) {
  // Next.js 15+ requires params to be unwrapped with `use()`
  const { id } = use(params);

  const [property, setProperty] = useState<{ title: string; splat_url?: string } | null>(null);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    const demo = DEMO_TOURS[id];
    if (demo) {
      setProperty({ title: demo.title, splat_url: demo.splatUrl });
      setLoading(false);
      return;
    }
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/properties/${id}`)
      .then((r) => r.json())
      .then((data) => { setProperty(data); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, [id]);

  const splatUrl = property?.splat_url
    || 'https://huggingface.co/cakewalk/splat-data/resolve/main/nike.splat';

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0a0a0f', display: 'flex', flexDirection: 'column' }}>

      {/* ── Top HUD ─────────────────────────────────────────────────────── */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 60,
        background: 'rgba(10,10,15,0.85)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 1.5rem', gap: '1rem',
      }}>
        <Link href={`/property/${id}`} style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          color: 'rgba(255,255,255,0.65)', textDecoration: 'none',
          fontSize: '0.875rem', fontWeight: 500,
        }}>← Exit Tour</Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            background: '#22c55e', boxShadow: '0 0 8px #22c55e',
            animation: 'pulse 2s ease infinite',
          }} />
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            {property?.title || 'Virtual Tour'} · Live 3D
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="tag" style={{ fontSize: '0.65rem' }}>▶ PlayCanvas</span>
          <span className="tag" style={{ fontSize: '0.65rem' }}>SuperSplat</span>
        </div>
      </div>

      {/* ── Viewer ──────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, paddingTop: 60 }}>
        {!loading
          ? <GaussianViewer splatUrl={splatUrl} propertyTitle={property?.title} />
          : (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: 60, height: 60, margin: '0 auto 1.5rem',
                  border: '3px solid rgba(108,99,255,0.3)',
                  borderTop: '3px solid #6c63ff',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                }} />
                <p style={{ fontWeight: 600 }}>Preparing Tour…</p>
              </div>
            </div>
          )}
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;}50%{opacity:0.4;} }
        @keyframes spin  { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
