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

const HERO_IMAGE = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=90';

export default async function HomePage() {
  const properties = await getProperties();
  const tourCount = properties.filter((p) => p.tour_status === 'ready').length;
  const stateCount = new Set(properties.map((p) => p.state)).size;

  const [lead, ...rest] = properties;

  const steps = [
    {
      num: '01',
      title: 'Walk it, shoot it',
      desc: 'About a hundred overlapping photos from any modern phone is enough. We cover every room, corner to corner, at eye height — the whole walk takes half an hour.',
    },
    {
      num: '02',
      title: 'Let the machine build it',
      desc: 'Reconstruction software fits millions of tiny 3D ellipsoids to the photos, a sort of photographic clay that agrees with every angle you captured. This is the Gaussian Splatting step.',
    },
    {
      num: '03',
      title: 'Send a link, not an app',
      desc: 'The finished .splat file streams from storage and renders in real time with WebGL. It opens in a browser tab on any device — no headset, no download, no appointment.',
    },
  ];

  return (
    <div style={{ paddingTop: 0 }}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section style={{ padding: '8.5rem 2rem 4.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 1fr)',
            gap: '4.5rem',
            alignItems: 'center',
          }} className="hero-grid">
            {/* Copy */}
            <div>
              <span className="kicker" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
                Gauss Realty — proof of concept
              </span>

              <h1 className="serif fade-in-up" style={{
                fontSize: 'clamp(2.6rem, 5.2vw, 4.5rem)',
                fontWeight: 560,
                lineHeight: 1.04,
                letterSpacing: '-0.02em',
                marginBottom: '1.75rem',
              }}>
                Photographs you can{' '}
                <em style={{ fontStyle: 'italic', fontWeight: 480 }}>walk through.</em>
              </h1>

              <p className="lede fade-in-up delay-100" style={{ maxWidth: 470, marginBottom: '2.5rem' }}>
                Every home below carries a full 3D scan of its interior. The scans are shot on a
                phone, rebuilt by a machine, and opened in your browser — no headset, no app,
                no appointment.
              </p>

              <div className="fade-in-up delay-200" style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                <a href="#listings" className="btn-primary">Browse the listings</a>
                <a href="#how" className="btn-ghost">How the tours are made</a>
              </div>

              {/* Facts row */}
              <div className="fade-in-up delay-300" style={{
                display: 'flex', gap: '2.75rem', flexWrap: 'wrap',
                borderTop: '1px solid var(--rule)',
                marginTop: '3.25rem', paddingTop: '1.4rem',
              }}>
                {[
                  { v: String(properties.length), l: 'homes in the portfolio' },
                  { v: String(tourCount), l: 'with live 3D tours' },
                  { v: '~100', l: 'photos per tour' },
                  { v: String(stateCount), l: 'states covered' },
                ].map((f) => (
                  <div key={f.l}>
                    <div className="serif" style={{ fontSize: '1.9rem', fontWeight: 560, lineHeight: 1.1 }}>{f.v}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--ink-faint)', letterSpacing: '0.03em', marginTop: '0.2rem' }}>{f.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photograph */}
            <figure className="fade-in-up delay-150" style={{ margin: 0 }}>
              <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--paper-deep)' }}>
                <img
                  src={HERO_IMAGE}
                  alt="Skyline Penthouse living room — a live 3D scan"
                  style={{ width: '100%', display: 'block', aspectRatio: '4/3.3', objectFit: 'cover' }}
                />
                <span className="tag tour" style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(247,244,238,0.92)' }}>
                  <span className="dot" /> Live 3D scene
                </span>
              </div>
              <figcaption style={{
                display: 'flex', justifyContent: 'space-between', gap: '1rem',
                borderTop: '1px solid var(--rule)',
                padding: '0.65rem 0.1rem',
                fontSize: '0.72rem', color: 'var(--ink-faint)', letterSpacing: '0.03em',
              }}>
                <span>Skyline Penthouse — San Francisco</span>
                <span style={{ whiteSpace: 'nowrap' }}>captured on a phone</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── Inventory ────────────────────────────────────────────────────── */}
      <section id="listings" style={{ padding: '4.5rem 2rem 5.5rem', borderTop: '1px solid var(--rule)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            gap: '2rem', flexWrap: 'wrap', marginBottom: '3.5rem',
          }}>
            <div>
              <span className="kicker" style={{ display: 'inline-block', marginBottom: '1rem' }}>01 — The inventory</span>
              <h2 className="serif" style={{
                fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)',
                fontWeight: 560, letterSpacing: '-0.02em', lineHeight: 1.1,
              }}>
                Homes on the market
              </h2>
            </div>
            <p className="lede" style={{ maxWidth: 400, fontSize: '0.85rem' }}>
              All {properties.length} are part of the demo portfolio. The ones carrying a{' '}
              <span style={{ color: 'var(--terra)', fontWeight: 650 }}>terracotta marker</span>{' '}
              open straight into a 3D walkthrough.
            </p>
          </div>

          {/* Lead listing */}
          {lead && <PropertyCard property={lead} index={0} featured />}

          {/* The rest */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '3.25rem 2.75rem',
            marginTop: '4rem',
          }}>
            {rest.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────────────── */}
      <section id="how" style={{ padding: '5.5rem 2rem', borderTop: '1px solid var(--rule)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ marginBottom: '2rem' }}>
            <span className="kicker" style={{ display: 'inline-block', marginBottom: '1rem' }}>02 — The process</span>
            <h2 className="serif" style={{
              fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)',
              fontWeight: 560, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '1rem',
            }}>
              From door to 3D in three steps
            </h2>
            <p className="lede" style={{ maxWidth: 520 }}>
              The technique is called Gaussian Splatting. It sits somewhere between photography
              and photogrammetry — here is the plain-English version.
            </p>
          </div>

          <div style={{ marginTop: '3rem' }}>
            {steps.map((s, i) => (
              <div key={s.num} className="step-row">
                <div className="serif" style={{ fontSize: '2.6rem', fontWeight: 500, color: 'var(--ink-faint)', lineHeight: 1 }}>{s.num}</div>
                <h3 className="serif" style={{ fontSize: '1.55rem', fontWeight: 560, letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                  {s.title}
                </h3>
                <p className="lede step-desc" style={{ fontSize: '0.92rem' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── For agents ───────────────────────────────────────────────────── */}
      <section id="agents" style={{ padding: '0 2rem 6rem' }}>
        <div className="panel" style={{
          maxWidth: 1100, margin: '0 auto',
          padding: '3.75rem 3.5rem',
        }}>
          <div className="agents-grid">
          <div>
            <span className="kicker" style={{ display: 'inline-block', marginBottom: '1rem' }}>03 — For agents</span>
            <h2 className="serif" style={{
              fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
              fontWeight: 560, letterSpacing: '-0.02em', lineHeight: 1.12, marginBottom: '1.25rem',
            }}>
              Put your portfolio in 3D
            </h2>
            <p className="lede" style={{ marginBottom: '2rem' }}>
              List a property, upload a scan, and your buyers get a walkthrough they can take
              home. Listing, upload, publish — about five minutes in the dashboard.
            </p>
            <a href="/admin" className="btn-primary">Open the agent dashboard</a>
          </div>

          <div style={{ borderTop: '1px solid var(--rule)' }}>
            {[
              { k: 'Capture', v: 'one phone, ~30 minutes per home' },
              { k: 'Publish', v: 'about five minutes in the dashboard' },
              { k: 'Share',   v: 'a link — nothing else to install' },
            ].map((row) => (
              <div key={row.k} style={{
                display: 'flex', justifyContent: 'space-between', gap: '1.5rem',
                padding: '1.1rem 0',
                borderBottom: '1px solid var(--rule)',
                fontSize: '0.85rem',
              }}>
                <span style={{ fontWeight: 650, letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: '0.7rem', paddingTop: '0.15rem' }}>{row.k}</span>
                <span style={{ color: 'var(--ink-soft)', textAlign: 'right' }}>{row.v}</span>
              </div>
            ))}
            <p style={{ fontSize: '0.72rem', color: 'var(--ink-faint)', marginTop: '1.25rem', lineHeight: 1.7 }}>
              Built with Next.js · Node.js · PostgreSQL · S3 · PlayCanvas SuperSplat. Proof of
              concept — imagery is demo photography and tours are public SuperSplat scenes.
            </p>
          </div>
        </div>
      </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid var(--rule)', padding: '4rem 2rem 3rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', textAlign: 'center' }}>
          <div className="serif" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', fontWeight: 560, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
            Gauss Realty
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-faint)', marginBottom: '0.5rem' }}>
            © 2025 Gauss Realty — a proof of concept.
          </p>
          <p style={{ fontSize: '0.72rem', color: 'var(--ink-faint)' }}>
            Captured on a phone · rebuilt by a machine · walkable in a browser.
          </p>
        </div>
      </footer>
    </div>
  );
}
