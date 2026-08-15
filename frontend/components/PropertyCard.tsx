'use client';

import Link from 'next/link';
import { Property } from '@/lib/demo-data';

export type { Property };

function ArrowIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

export default function PropertyCard({ property, index, featured }: {
  property: Property;
  index?: number;
  featured?: boolean;
}) {
  const hasTour = property.tour_status === 'ready';
  const specs = [
    `${property.bedrooms} bed${property.bedrooms === 1 ? '' : 's'}`,
    `${property.bathrooms} bath${property.bathrooms === 1 ? '' : 's'}`,
    `${Number(property.area_sqft).toLocaleString()} ft²`,
  ].join('   ·   ');

  return (
    <Link
      href={`/property/${property.id}`}
      className={`folio${featured ? ' folio-featured' : ''}`}
      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
    >
      {/* Photo */}
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--paper-deep)',
        aspectRatio: featured ? undefined : '4/3',
      }} className={featured ? 'folio-media' : undefined}>
        <img
          src={property.thumbnail_url || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'}
          alt={property.title}
          className="folio-img"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div style={{
          position: 'absolute', top: 12, left: 12,
          fontFamily: 'var(--serif)', fontSize: '0.75rem', fontWeight: 600,
          color: 'var(--paper)',
          background: 'rgba(28,26,23,0.75)',
          padding: '0.25rem 0.6rem',
          letterSpacing: '0.08em',
        }}>
          {index !== undefined ? `No. ${String(index + 1).padStart(2, '0')}` : ''}
        </div>
        {hasTour && (
          <span className="tag tour" style={{
            position: 'absolute', top: 12, right: 12,
            background: 'rgba(247,244,238,0.92)',
            fontSize: '0.6rem',
          }}>
            <span className="dot" /> 3D tour
          </span>
        )}
      </div>

      {/* Body */}
      <div className={featured ? 'folio-body' : undefined} style={{ paddingTop: featured ? 0 : '1rem' }}>
        <div style={{
          fontFamily: 'var(--serif)',
          fontSize: featured ? '1.75rem' : '1.3rem',
          fontWeight: 600,
          lineHeight: 1.25,
          letterSpacing: '-0.01em',
          marginBottom: '0.35rem',
        }}>
          {property.title}
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--ink-faint)', marginBottom: '0.9rem' }}>
          {property.city}, {property.state}
        </div>

        <div style={{
          fontSize: '0.78rem', color: 'var(--ink-soft)',
          fontVariantNumeric: 'tabular-nums',
          padding: '0.8rem 0',
          borderTop: '1px solid var(--rule)',
          borderBottom: '1px solid var(--rule)',
          marginBottom: '0.9rem',
        }}>
          {specs}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <span style={{
            fontFamily: 'var(--serif)',
            fontSize: featured ? '1.5rem' : '1.2rem',
            fontWeight: 600,
          }}>
            ${Number(property.price).toLocaleString()}
          </span>
          <span className="link-arrow" style={{ fontSize: '0.75rem', flexShrink: 0 }}>
            {hasTour ? 'Walk the 3D tour' : 'View the listing'} <ArrowIcon />
          </span>
        </div>
      </div>
    </Link>
  );
}
