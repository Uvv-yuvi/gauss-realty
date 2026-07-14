'use client';

import { useState, useRef, useEffect } from 'react';

interface GaussianViewerProps {
  splatUrl: string;
  propertyTitle?: string;
}

/**
 * GaussianViewer — powered by the PlayCanvas SuperSplat Viewer.
 *
 * The SuperSplat viewer is the official PlayCanvas Gaussian Splatting viewer.
 * We embed it in a sandboxed <iframe> and pass the splat URL via the `content`
 * query-parameter.  Using `noui=1` hides the SuperSplat chrome so our own HUD
 * remains the primary UI.
 *
 * Supported file formats: .splat · .ply · .compressed.ply · .sog
 */
export default function GaussianViewer({ splatUrl, propertyTitle }: GaussianViewerProps) {
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);
  const [hint,    setHint]    = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Build the SuperSplat viewer URL
  const viewerSrc = `https://playcanvas.github.io/supersplat-viewer/?content=${encodeURIComponent(splatUrl)}&noui=1`;

  // Dismiss the hint on first interaction inside the iframe container
  useEffect(() => {
    const el = iframeRef.current?.parentElement;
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
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: '#08080f',
        overflow: 'hidden',
      }}
    >
      {/* ── PlayCanvas SuperSplat Viewer iframe ────────────────────────────── */}
      <iframe
        ref={iframeRef}
        src={viewerSrc}
        title={`3D Tour — ${propertyTitle ?? 'Virtual Tour'}`}
        allow="xr-spatial-tracking; fullscreen"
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
          // Give the PlayCanvas engine a moment to actually start rendering
          // before we fade away the loading overlay.
          setTimeout(() => setLoading(false), 1800);
        }}
        onError={() => {
          setError('Could not load the PlayCanvas viewer. Check your internet connection.');
          setLoading(false);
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
          {/* PlayCanvas-branded spinner */}
          <div style={{ position: 'relative', width: 72, height: 72 }}>
            <div style={{
              position: 'absolute', inset: 0,
              border: '2px solid rgba(108,99,255,0.15)',
              borderTop: '2px solid #6c63ff',
              borderRadius: '50%',
              animation: 'pc-spin 0.9s linear infinite',
            }} />
            <div style={{
              position: 'absolute', inset: 8,
              border: '2px solid rgba(196,113,237,0.15)',
              borderTop: '2px solid #c471ed',
              borderRadius: '50%',
              animation: 'pc-spin 1.4s linear infinite reverse',
            }} />
            {/* PlayCanvas triangle logo mark */}
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem',
            }}>
              ▶
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <p style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.35rem', letterSpacing: '-0.01em' }}>
              Initialising PlayCanvas Viewer
            </p>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.38)', letterSpacing: '0.02em' }}>
              {propertyTitle ?? 'Virtual Tour'} &nbsp;·&nbsp; Gaussian Splatting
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

          {/* Powered-by badge */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.45rem',
            fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 8, padding: '0.35rem 0.75rem',
          }}>
            <span style={{ fontSize: '0.85rem' }}>▶</span>
            Powered by PlayCanvas Engine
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
        <div
          style={{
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
          }}
        >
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

      {/* ── Error toast ────────────────────────────────────────────────────── */}
      {error && !loading && (
        <div
          style={{
            position: 'absolute', top: 16, left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(255,100,80,0.12)',
            border: '1px solid rgba(255,100,80,0.3)',
            borderRadius: 10, padding: '0.75rem 1.25rem',
            fontSize: '0.8rem', color: '#ff9b80',
            backdropFilter: 'blur(12px)',
            maxWidth: '80%', textAlign: 'center',
            zIndex: 20,
          }}
        >
          ⚠️ {error}
        </div>
      )}
    </div>
  );
}
