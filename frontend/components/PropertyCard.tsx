'use client';

import Link from 'next/link';
import { Property } from '@/lib/demo-data';

export type { Property };

export default function PropertyCard({ property }: { property: Property }) {
  const hasTour = property.tour_status === 'ready';

  return (
    <div className="glass-card property-card" style={{
      borderRadius: '1.25rem',
      overflow: 'hidden',
      cursor: 'pointer',
    }}>
      {/* Image */}
      <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
        <img
          src={property.thumbnail_url || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'}
          alt={property.title}
          className="card-img-zoom"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Overlay gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)',
        }} />

        {/* Tour badge */}
        {hasTour && (
          <div style={{
            position: 'absolute', top: 14, right: 14,
            background: 'linear-gradient(135deg, #6c63ff, #c471ed)',
            borderRadius: 8, padding: '0.35rem 0.75rem',
            fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: 'white',
            display: 'flex', alignItems: 'center', gap: '0.35rem',
            boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
          }}>
            <span style={{ fontSize: '0.8rem' }}>●</span> 3D Tour
          </div>
        )}

        {/* Price on image */}
        <div style={{
          position: 'absolute', bottom: 14, left: 14,
          fontSize: '1.3rem', fontWeight: 800, color: 'white',
          textShadow: '0 2px 8px rgba(0,0,0,0.5)',
        }}>
          ${Number(property.price).toLocaleString()}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '1.25rem 1.5rem 1.5rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.35rem', lineHeight: 1.3 }}>
          {property.title}
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', marginBottom: '1rem' }}>
          📍 {property.city}, {property.state}
        </p>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.25rem' }}>
          {[
            { icon: '🛏', val: `${property.bedrooms} bd` },
            { icon: '🚿', val: `${property.bathrooms} ba` },
            { icon: '📐', val: `${Number(property.area_sqft).toLocaleString()} ft²` },
          ].map((s) => (
            <span key={s.val} className="stat-badge">
              <span>{s.icon}</span>
              <span style={{ color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{s.val}</span>
            </span>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link href={`/property/${property.id}`} className="btn-ghost" style={{
            flex: 1, textAlign: 'center', textDecoration: 'none', fontSize: '0.85rem',
          }}>Details</Link>

          {hasTour ? (
            <Link href={`/tour/${property.id}`} className="btn-primary" style={{
              flex: 1, textAlign: 'center', textDecoration: 'none', fontSize: '0.85rem',
            }}>
              <span>▶ Virtual Tour</span>
            </Link>
          ) : (
            <button className="btn-ghost" disabled style={{
              flex: 1, fontSize: '0.85rem', opacity: 0.4, cursor: 'not-allowed',
            }}>No Tour Yet</button>
          )}
        </div>
      </div>
    </div>
  );
}
