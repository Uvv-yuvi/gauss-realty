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
        background: '#08080f',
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
            background: 'rgba(8,8,15,0.97)',
            gap: '1.75rem',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          {/* Dual-ring spinner */}
          <div style={{ position: 'relative', width: 72, height: 72 }}>
            <div style={{
              position: 'absolute', inset: 0,
              border: '2px solid rgba(108,99,255,0.15)',
              borderTop: '2px solid #6c63ff',
              borderRadius: '50%',
              animation: 'pc-spin 0.9s linear infinite',
            }} />
            <div style={{
              position: 'absolute', inset: 10,
              border: '2px solid rgba(196,113,237,0.15)',
              borderTop: '2px solid #c471ed',
              borderRadius: '50%',
              animation: 'pc-spin 1.4s linear infinite reverse',
            }} />
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', color: 'rgba(255,255,255,0.6)',
            }}>▶</div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <p style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.35rem', letterSpacing: '-0.01em' }}>
              Loading 3D Scene
            </p>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.38)', letterSpacing: '0.02em' }}>
              {propertyTitle ?? 'Virtual Tour'} &nbsp;·&nbsp; PlayCanvas SuperSplat
            </p>
          </div>

          {/* Animated progress bar */}
          <div style={{
            width: 220, height: 3,
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 99, overflow: 'hidden',
          }}>
            <div style={{
              width: '55%', height: '100%',
              background: 'linear-gradient(90deg, #6c63ff, #c471ed, #ff6584)',
              borderRadius: 99,
              animation: 'pc-slide 1.6s ease-in-out infinite alternate',
            }} />
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.45rem',
            fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 8, padding: '0.35rem 0.75rem',
          }}>
            <span style={{ fontSize: '0.85rem' }}>▶</span>
            Powered by PlayCanvas SuperSplat
          </div>

          <style>{`
            @keyframes pc-spin  { to { transform: rotate(360deg); } }
            @keyframes pc-slide {
              from { transform: translateX(-100px); }
              to   { transform: translateX(160px); }
            }
          `}</style>
        </div>
      )}

      {/* ── Controls hint ──────────────────────────────────────────────────── */}
      {!loading && hint && (
        <div style={{
          position: 'absolute', bottom: 24, left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0,0,0,0.55)',
          border: '1px solid rgba(255,255,255,0.09)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderRadius: 12,
          padding: '0.65rem 1.4rem',
          fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)',
          display: 'flex', gap: '1.6rem',
          pointerEvents: 'none', whiteSpace: 'nowrap',
          animation: 'pc-fadeup 0.5s ease both',
          zIndex: 5,
        }}>
          <span>🖱 Drag to orbit</span>
          <span>⚙️ Scroll to zoom</span>
          <span>📱 Pinch on mobile</span>
          <style>{`
            @keyframes pc-fadeup {
              from { opacity: 0; transform: translate(-50%, 12px); }
              to   { opacity: 1; transform: translate(-50%, 0); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
