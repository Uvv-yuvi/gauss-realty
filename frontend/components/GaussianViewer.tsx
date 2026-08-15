'use client';

import { useState, useRef, useEffect } from 'react';

interface GaussianViewerProps {
  splatUrl: string;
  propertyTitle?: string;
}

/**
 * GaussianViewer — embeds a superspl.at hosted Gaussian Splatting scene.
 *
 * The splatUrl should be a full superspl.at viewer URL:
 *   https://superspl.at/s?id=<scene-id>
 *
 * This is embedded directly as an iframe — superspl.at scenes are fully
 * self-contained and include the PlayCanvas engine + interactive viewer UI.
 */
/**
 * Resolves the correct iframe src depending on the splatUrl type:
 *
 *  superspl.at scene  →  use directly as iframe src
 *    e.g. https://superspl.at/s?id=20f257fe
 *
 *  raw .ply / .splat  →  wrap in PlayCanvas SuperSplat viewer
 *    e.g. http://localhost:4000/uploads/abc.ply
 *    becomes: https://playcanvas.github.io/supersplat-viewer/?content=<encoded>&noui=1
 */
function resolveViewerUrl(splatUrl: string): string {
  // Already a hosted viewer scene — use as-is
  if (splatUrl.includes('superspl.at') || splatUrl.includes('playcanvas.github.io')) {
    return splatUrl;
  }
  // Raw file (.ply, .splat, .compressed) — wrap in PlayCanvas viewer
  return `https://playcanvas.github.io/supersplat-viewer/?content=${encodeURIComponent(splatUrl)}&noui=1`;
}

export default function GaussianViewer({ splatUrl, propertyTitle }: GaussianViewerProps) {
  const viewerUrl = resolveViewerUrl(splatUrl);

  const [loading, setLoading] = useState(true);
  const [hint,    setHint]    = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Dismiss hint on first interaction
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const dismiss = () => setHint(false);
    el.addEventListener('mousedown', dismiss, { once: true });
    el.addEventListener('touchstart', dismiss, { once: true });
    el.addEventListener('wheel',      dismiss, { once: true });
    return () => {
      el.removeEventListener('mousedown', dismiss);
      el.removeEventListener('touchstart', dismiss);
      el.removeEventListener('wheel',      dismiss);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: '#121110',
        overflow: 'hidden',
      }}
    >
      {/* ── SuperSplat Viewer iframe ──────────────────────────────────────── */}
      <iframe
        id="viewer"
        src={viewerUrl}
        title={`3D Tour — ${propertyTitle ?? 'Virtual Tour'}`}
        allow="fullscreen; xr-spatial-tracking"
        allowFullScreen
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          border: 'none',
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.6s ease',
        }}
        onLoad={() => {
          // Short grace period to let the PlayCanvas scene begin rendering
          setTimeout(() => setLoading(false), 1500);
        }}
      />

      {/* ── Loading overlay ────────────────────────────────────────────────── */}
      {loading && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#121110',
            gap: '1.5rem',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          <div style={{ position: 'relative', width: 56, height: 56 }}>
            <div style={{
              position: 'absolute', inset: 0,
              border: '1px solid rgba(255,255,255,0.14)',
              borderTopColor: 'rgba(255,255,255,0.85)',
              borderRadius: '50%',
              animation: 'gv-spin 0.9s linear infinite',
            }} />
          </div>

          <div style={{ textAlign: 'center' }}>
            <p className="serif" style={{
              color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', marginBottom: '0.3rem',
              letterSpacing: '0.01em',
            }}>
              {propertyTitle ?? 'Opening the scan'}
            </p>
            <p style={{
              fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)',
              letterSpacing: '0.14em', textTransform: 'uppercase',
            }}>
              Reconstructing view
            </p>
          </div>

          {/* Thin progress line */}
          <div style={{
            width: 200, height: 1,
            background: 'rgba(255,255,255,0.12)',
            overflow: 'hidden',
          }}>
            <div style={{
              width: '40%', height: '100%',
              background: 'rgba(255,255,255,0.75)',
              animation: 'gv-slide 1.5s ease-in-out infinite alternate',
            }} />
          </div>

          <style>{`
            @keyframes gv-spin  { to { transform: rotate(360deg); } }
            @keyframes gv-slide {
              from { transform: translateX(-60px); }
              to   { transform: translateX(300px); }
            }
          `}</style>
        </div>
      )}

      {/* ── Controls hint ──────────────────────────────────────────────────── */}
      {!loading && hint && (
        <div style={{
          position: 'absolute', bottom: 24, left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(18,17,16,0.8)',
          border: '1px solid rgba(255,255,255,0.14)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRadius: 2,
          padding: '0.6rem 1.3rem',
          fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)',
          letterSpacing: '0.02em',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          animation: 'gv-fadeup 0.5s ease both',
          zIndex: 5,
        }}>
          Drag to look around&ensp;·&ensp;Scroll to zoom&ensp;·&ensp;Pinch on mobile
          <style>{`
            @keyframes gv-fadeup {
              from { opacity: 0; transform: translate(-50%, 10px); }
              to   { opacity: 1; transform: translate(-50%, 0); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
