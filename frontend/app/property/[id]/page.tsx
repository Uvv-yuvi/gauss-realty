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
    <div style={{ paddingTop: 76, minHeight: '100vh' }}>

      {/* ── Back link ─────────────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '1.75rem 2rem 0' }}>
        <Link href="/#listings" className="link-arrow" style={{ fontSize: '0.78rem' }}>
          ← The inventory
        </Link>
      </div>

      {/* ── Photograph ────────────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '1.5rem 2rem 0' }}>
        <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--paper-deep)' }}>
          <img
            src={property.thumbnail_url}
            alt={property.title}
            style={{ width: '100%', display: 'block', maxHeight: '62vh', objectFit: 'cover' }}
          />
          {hasTour && (
            <span className="tag tour" style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(247,244,238,0.92)' }}>
              <span className="dot" /> 3D tour available
            </span>
          )}
        </div>

        {/* Caption bar */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          gap: '1.5rem', flexWrap: 'wrap',
          padding: '1.1rem 0.1rem',
          borderBottom: '1px solid var(--rule)',
        }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>
            {property.address}, {property.city}, {property.state}
          </span>
          <span className="serif" style={{ fontSize: '1.7rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
            ${Number(property.price).toLocaleString()}
          </span>
        </div>
      </div>

      {/* ── Details ───────────────────────────────────────────────────────── */}
      <div className="property-detail-grid" style={{ paddingTop: '3rem' }}>

        {/* Left column */}
        <div>
          <h1 className="serif" style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 560, letterSpacing: '-0.02em', lineHeight: 1.08,
            marginBottom: '1.5rem',
          }}>
            {property.title}
          </h1>

          {/* Specs — ruled row */}
          <div style={{
            display: 'flex',
            borderTop: '1px solid var(--rule)',
            borderBottom: '1px solid var(--rule)',
            marginBottom: '2.75rem',
          }}>
            {[
              { label: 'Bedrooms', value: property.bedrooms },
              { label: 'Bathrooms', value: property.bathrooms },
              { label: 'Area', value: `${Number(property.area_sqft).toLocaleString()} ft²` },
            ].map((s, i) => (
              <div key={s.label} style={{
                flex: 1, padding: '1.4rem 1.25rem 1.4rem 0',
                borderLeft: i > 0 ? '1px solid var(--rule)' : 'none',
                paddingLeft: i > 0 ? '1.25rem' : 0,
              }}>
                <div className="serif" style={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.1 }}>{s.value}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--ink-faint)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.3rem' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <span className="kicker" style={{ display: 'inline-block', marginBottom: '0.9rem' }}>The property</span>
          <p className="serif" style={{
            fontSize: '1.12rem', lineHeight: 1.85, color: 'var(--ink-soft)', fontWeight: 420,
          }}>
            {property.description}
          </p>

          {/* Tour CTA band */}
          {hasTour && (
            <div className="panel" style={{
              marginTop: '2.75rem', padding: '1.9rem 2rem',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: '2rem', flexWrap: 'wrap',
            }}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <h3 className="serif" style={{ fontWeight: 600, fontSize: '1.2rem', marginBottom: '0.35rem' }}>
                  This home has a live 3D tour
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', lineHeight: 1.65 }}>
                  Walk the full interior in your browser — rendered in real time from a scan,
                  exactly as it was photographed.
                </p>
              </div>
              <Link href={`/tour/${property.id}`} className="btn-primary">
                Walk the tour
              </Link>
            </div>
          )}
        </div>

        {/* Right column — agent card */}
        <div>
          <div className="panel" style={{ padding: '2rem 1.75rem', position: 'sticky', top: 96 }}>
            <div style={{
              fontSize: '0.68rem', fontWeight: 650, letterSpacing: '0.14em', textTransform: 'uppercase',
              color: 'var(--ink-faint)', marginBottom: '1.4rem',
            }}>
              Listed by
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.75rem' }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
                background: 'var(--ink)', color: 'var(--paper)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--serif)', fontWeight: 600, fontSize: '1.3rem',
              }}>
                {property.agent_name?.[0] || 'A'}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{property.agent_name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-faint)' }}>{property.agent_email}</div>
              </div>
            </div>

            <button className="btn-primary" style={{ width: '100%', marginBottom: '0.65rem' }}>
              Contact agent
            </button>
            <button className="btn-ghost" style={{ width: '100%' }}>
              Save to shortlist
            </button>

            <div style={{
              marginTop: '1.5rem', paddingTop: '1.25rem',
              borderTop: '1px solid var(--rule)',
              fontSize: '0.7rem', color: 'var(--ink-faint)', textAlign: 'center', lineHeight: 1.6,
            }}>
              Part of the Gauss Realty demo portfolio.
              <br />Imagery is illustrative.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
