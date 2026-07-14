import PropertyCard, { Property } from '@/components/PropertyCard';
import { fetchProperties } from '@/lib/api';
import { DEMO_PROPERTIES } from '@/lib/demo-data';

async function getProperties(): Promise<Property[]> {
  try {
    return await fetchProperties();
  } catch {
    return DEMO_PROPERTIES;
  }
}

export default async function HomePage() {
  const properties = await getProperties();
  const tourCount  = properties.filter((p) => p.tour_status === 'ready').length;

  return (
    <div style={{ paddingTop: 80 }}>

      {/* ── Hero Section ──────────────────────────────────────────────────── */}
      <section style={{
        position: 'relative', overflow: 'hidden',
        padding: '6rem 2rem 5rem',
        textAlign: 'center',
      }}>
        {/* Background orbs */}
        <div className="orb" style={{
          width: 600, height: 600, top: -200, left: '50%', transform: 'translateX(-50%)',
          background: 'radial-gradient(circle, rgba(108,99,255,0.18) 0%, transparent 70%)',
        }} />
        <div className="orb" style={{
          width: 400, height: 400, top: 100, left: '10%',
          background: 'radial-gradient(circle, rgba(196,113,237,0.12) 0%, transparent 70%)',
        }} />
        <div className="orb" style={{
          width: 350, height: 350, top: 50, right: '8%',
          background: 'radial-gradient(circle, rgba(255,101,132,0.1) 0%, transparent 70%)',
        }} />

        {/* Badge */}
        <div className="fade-in-up" style={{ marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
          <span className="tag">✦ 3D Gaussian Splatting</span>
          <span className="tag">WebGL Powered</span>
        </div>

        {/* Headline */}
        <h1 className="fade-in-up delay-100" style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: '-0.03em',
          marginBottom: '1.5rem',
        }}>
          Tour Your Future Home<br />
          <span className="gradient-text">In Photorealistic 3D</span>
        </h1>

        <p className="fade-in-up delay-200" style={{
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          color: 'rgba(255,255,255,0.55)',
          maxWidth: 560, margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}>
          No VR headset required. Walk through premium properties entirely in your browser, 
          powered by cutting-edge Gaussian Splatting technology.
        </p>

        {/* CTA buttons */}
        <div className="fade-in-up delay-300" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#listings" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
            <span>Browse Properties</span>
          </a>
          <a href="/admin" className="btn-ghost" style={{ textDecoration: 'none', display: 'inline-block' }}>
            List a Property
          </a>
        </div>

        {/* Stats row */}
        <div className="fade-in-up delay-400" style={{
          display: 'flex', gap: '3rem', justifyContent: 'center',
          marginTop: '4rem', flexWrap: 'wrap',
        }}>
          {[
            { value: `${properties.length}`, label: 'Premium Listings' },
            { value: `${tourCount}`, label: '3D Tours Available' },
            { value: '100%', label: 'Browser Native' },
            { value: '0', label: 'Apps Required' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: '2.25rem', fontWeight: 800,
                background: 'linear-gradient(135deg, #6c63ff, #c471ed)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>{s.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', marginTop: '0.25rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tech Banner ───────────────────────────────────────────────────── */}
      <section style={{
        padding: '2rem',
        background: 'linear-gradient(90deg, rgba(108,99,255,0.08) 0%, rgba(196,113,237,0.08) 100%)',
        borderTop: '1px solid rgba(108,99,255,0.15)',
        borderBottom: '1px solid rgba(108,99,255,0.15)',
      }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'flex', flexWrap: 'wrap', gap: '2rem',
          alignItems: 'center', justifyContent: 'center',
        }}>
          {['Next.js 14', 'Node.js', 'PostgreSQL', 'AWS S3', 'PlayCanvas SuperSplat', 'WebGPU / WebGL', '3D Gaussian Splatting'].map((tech) => (
            <span key={tech} style={{
              fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)',
              letterSpacing: '0.06em', textTransform: 'uppercase',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#6c63ff', display: 'inline-block' }} />
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* ── Listings Grid ─────────────────────────────────────────────────── */}
      <section id="listings" style={{ maxWidth: 1280, margin: '0 auto', padding: '5rem 2rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <span className="tag" style={{ marginBottom: '1rem', display: 'inline-block' }}>Featured Listings</span>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.75rem',
          }}>Premium Properties</h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.95rem', maxWidth: 450 }}>
            Properties with the <span style={{ color: '#a8a3ff', fontWeight: 600 }}>● 3D Tour</span> badge 
            offer interactive Gaussian Splat walkthroughs.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1.75rem',
        }}>
          {properties.map((property, i) => (
            <div key={property.id} className="fade-in-up" style={{ animationDelay: `${i * 0.08}s` }}>
              <PropertyCard property={property} />
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ──────────────────────────────────────────────────── */}
      <section style={{
        background: '#0f0f1a', borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '5rem 2rem',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <span className="tag" style={{ marginBottom: '1rem', display: 'inline-block' }}>Technology</span>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '1rem',
          }}>How 3D Gaussian Splatting Works</h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: '3.5rem', maxWidth: 540, margin: '0 auto 3.5rem' }}>
            From a set of photos to a fully interactive photorealistic 3D scene — in three steps.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {[
              {
                step: '01',
                icon: '📸',
                title: 'Photograph the Property',
                desc: '~100 overlapping photos from different angles are captured with any modern camera or phone.',
              },
              {
                step: '02',
                icon: '🤖',
                title: 'AI Reconstruction',
                desc: 'A neural model fits millions of 3D Gaussian "blobs" to match the colour from every photo angle.',
              },
              {
                step: '03',
                icon: '🌐',
                title: 'Stream in Browser',
                desc: 'The .splat scene is streamed from S3 and rendered in real-time via WebGL — no app required.',
              },
            ].map((item) => (
              <div key={item.step} className="glass-card" style={{
                borderRadius: '1.25rem',
                padding: '2rem 1.5rem',
                textAlign: 'center',
              }}>
                <div style={{
                  fontSize: '0.7rem', fontWeight: 700, color: 'rgba(108,99,255,0.7)',
                  letterSpacing: '0.1em', marginBottom: '1rem',
                }}>STEP {item.step}</div>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{item.icon}</div>
                <h3 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '1rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '2.5rem 2rem',
        textAlign: 'center',
        color: 'rgba(255,255,255,0.3)',
        fontSize: '0.8rem',
      }}>
        <p>© 2025 GaussRealty — Proof of Concept | Built with Next.js · Node.js · PostgreSQL · PlayCanvas · AWS S3</p>
      </footer>
    </div>
  );
}
