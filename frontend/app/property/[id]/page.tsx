import { fetchProperty } from '@/lib/api';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { DEMO_PROPERTIES_MAP, Property } from '@/lib/demo-data';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  let property: Property | undefined;
  try {
    property = await fetchProperty(id);
  } catch {
    property = DEMO_PROPERTIES_MAP[id];
  }
  if (!property) return { title: 'Property Not Found | Gauss Realty' };
  return {
    title: `${property.title} | Gauss Realty`,
    description: property.description,
  };
}

export default async function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let property: Property | undefined;
  try {
    property = await fetchProperty(id);
  } catch {
    property = DEMO_PROPERTIES_MAP[id];
  }
  if (!property) return notFound();

  const hasTour = property.tour_status === 'ready';

  return (
    <div style={{ paddingTop: 80, minHeight: '100vh' }}>

      {/* ── Hero Image ─────────────────────────────────────────────────────── */}
      <div style={{ position: 'relative', height: '55vh', overflow: 'hidden' }}>
        <img
          src={property.thumbnail_url}
          alt={property.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(10,10,15,0.3) 0%, rgba(10,10,15,0.95) 100%)',
        }} />

        {/* Back button */}
        <Link href="/" style={{
          position: 'absolute', top: 24, left: 24,
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 10, padding: '0.5rem 1rem',
          color: 'white', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500,
          display: 'flex', alignItems: 'center', gap: '0.5rem',
        }}>← Back</Link>

        {/* Price & location on image */}
        <div style={{ position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800 }}>
            ${Number(property.price).toLocaleString()}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1rem' }}>
            📍 {property.address}, {property.city}, {property.state}
          </div>
        </div>
      </div>

      {/* ── Details ────────────────────────────────────────────────────────── */}
      <div className="property-detail-grid">

        {/* Left column */}
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
            <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 800, lineHeight: 1.2 }}>
              {property.title}
            </h1>
            {hasTour && <span className="tag" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>✦ 3D Tour Available</span>}
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginBottom: '2.5rem' }}>
            {[
              { icon: '🛏', label: 'Bedrooms', value: property.bedrooms },
              { icon: '🚿', label: 'Bathrooms', value: property.bathrooms },
              { icon: '📐', label: 'Area', value: `${Number(property.area_sqft).toLocaleString()} ft²` },
            ].map((s) => (
              <div key={s.label} className="glass-card" style={{ borderRadius: 12, padding: '1rem 1.5rem', textAlign: 'center', minWidth: 100 }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>{s.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '1.15rem' }}>{s.value}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.2rem' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="glass-card" style={{ borderRadius: '1.25rem', padding: '2rem' }}>
            <h2 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '1.05rem' }}>About This Property</h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, fontSize: '0.95rem' }}>{property.description}</p>
          </div>

          {/* Tour CTA */}
          {hasTour && (
            <div className="glass-card" style={{
              borderRadius: '1.25rem', padding: '2rem', marginTop: '1.5rem',
              background: 'linear-gradient(135deg, rgba(108,99,255,0.12), rgba(196,113,237,0.08))',
              border: '1px solid rgba(108,99,255,0.25)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>🎮 Interactive 3D Tour Available</h3>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                    Walk through this property in photorealistic 3D, rendered in your browser using Gaussian Splatting technology.
                  </p>
                </div>
                <Link href={`/tour/${property.id}`} className="btn-primary" style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}>
                  <span>▶ Start Tour</span>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Right column — Agent card */}
        <div>
          <div className="glass-card" style={{ borderRadius: '1.25rem', padding: '2rem', position: 'sticky', top: 100 }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', fontSize: '1rem', color: 'rgba(255,255,255,0.7)' }}>Listed by</h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%',
                background: 'linear-gradient(135deg, #6c63ff, #c471ed)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: '1.2rem', flexShrink: 0,
              }}>
                {property.agent_name?.[0] || 'A'}
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>{property.agent_name}</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)' }}>{property.agent_email}</div>
              </div>
            </div>

            <button className="btn-primary" style={{ width: '100%', marginBottom: '0.75rem' }}>
              <span>📞 Contact Agent</span>
            </button>
            <button className="btn-ghost" style={{ width: '100%' }}>
              ❤️ Save Property
            </button>

            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>
                Listed on GaussRealty PoC Platform
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
