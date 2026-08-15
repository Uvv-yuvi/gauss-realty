'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Step { label: string; done: boolean; }

export default function AdminPage() {
  const [step,     setStep]     = useState<1 | 2 | 3>(1);
  const [property, setProperty] = useState({
    title: '', description: '', address: '', city: '', state: '',
    price: '', bedrooms: '', bathrooms: '', area_sqft: '', thumbnail_url: '', agent_name: '', agent_email: '',
  });
  const [propertyId,    setPropertyId]    = useState<string | null>(null);
  const [splatFile,     setSplatFile]     = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbMode,     setThumbMode]     = useState<'upload' | 'url'>('upload');
  const [uploadPct,     setUploadPct]     = useState(0);
  const [submitting,    setSubmitting]    = useState(false);
  const [success,      setSuccess]      = useState(false);
  const [error,        setError]        = useState<string | null>(null);

  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

  const handlePropertySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (thumbMode === 'upload' && !thumbnailFile && !property.thumbnail_url) {
      setError('Please upload a thumbnail image or switch to "Paste URL" mode.');
      return;
    }
    setSubmitting(true); setError(null);
    try {
      let finalThumbUrl = property.thumbnail_url;
      if (thumbMode === 'upload' && thumbnailFile) {
        const formData = new FormData();
        formData.append('imageFile', thumbnailFile);
        const imgRes = await fetch(`${API}/upload/image`, { method: 'POST', body: formData });
        if (!imgRes.ok) throw new Error(await imgRes.text() || 'Image upload failed');
        const imgData = await imgRes.json();
        finalThumbUrl = imgData.url;
      }

      const res = await fetch(`${API}/properties`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...property, thumbnail_url: finalThumbUrl, price: parseFloat(property.price), bedrooms: parseInt(property.bedrooms), bathrooms: parseFloat(property.bathrooms), area_sqft: parseInt(property.area_sqft) }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setPropertyId(data.id);
      setStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create property. Is the backend running?');
    } finally { setSubmitting(false); }
  };

  const handleUpload = async () => {
    if (!splatFile || !propertyId) return;
    setSubmitting(true); setError(null); setUploadPct(0);

    const formData = new FormData();
    formData.append('splatFile', splatFile);
    formData.append('property_id', propertyId);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API}/upload`);
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) setUploadPct(Math.round(e.loaded/e.total*100)); };
    xhr.onload = () => {
      setSubmitting(false);
      if (xhr.status >= 200 && xhr.status < 300) { setStep(3); setSuccess(true); }
      else setError(xhr.responseText);
    };
    xhr.onerror = () => { setSubmitting(false); setError('Network error during upload.'); };
    xhr.send(formData);
  };

  const field = (key: keyof typeof property, label: string, type = 'text', placeholder = '') => (
    <div>
      <label className="form-label" htmlFor={`field-${key}`}>{label}</label>
      <input
        id={`field-${key}`}
        type={type}
        placeholder={placeholder}
        value={property[key]}
        onChange={(e) => setProperty((p) => ({ ...p, [key]: e.target.value }))}
        className="form-input"
        required
      />
    </div>
  );

  const steps: Step[] = [
    { label: 'Property details', done: step > 1 },
    { label: 'Upload the scan',  done: step > 2 },
    { label: 'Done',             done: step > 3 },
  ];

  return (
    <div style={{ minHeight: '100vh', padding: '100px 2rem 4rem' }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="kicker" style={{ display: 'inline-block', marginBottom: '1rem' }}>For agents</span>
          <h1 className="serif" style={{
            fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 560,
            letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '0.9rem',
          }}>
            List a property
          </h1>
          <p className="lede" style={{ maxWidth: 520 }}>
            Create the listing, then attach a Gaussian Splat scan of the interior so buyers
            can walk it from a browser tab.
          </p>
        </div>

        {/* Step indicator */}
        <div className="steps-track">
          {steps.map((s, i) => (
            <div key={s.label} style={{
              flex: 1, display: 'flex', alignItems: 'center', gap: '1.1rem',
              padding: '0.9rem 1.25rem 0.9rem 0',
              borderTop: '2px solid transparent',
              borderBottom: '2px solid transparent',
              ...(step === i + 1 ? { borderTopColor: 'var(--ink)' } : {}),
            }}>
              <span className="serif" style={{
                fontSize: '1.3rem', fontWeight: 600, lineHeight: 1,
                color: s.done ? 'var(--green)' : step === i + 1 ? 'var(--ink)' : 'var(--ink-faint)',
              }}>
                {s.done ? '✓' : `0${i + 1}`}
              </span>
              <span style={{
                fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: step === i + 1 ? 'var(--ink)' : s.done ? 'var(--ink-soft)' : 'var(--ink-faint)',
              }}>
                {s.label}
              </span>
              {i < steps.length - 1 && (
                <span className="step-connector" style={{
                  flex: 1, height: 1, marginTop: 4,
                  background: s.done ? 'var(--green)' : 'var(--rule-dark)',
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div style={{
            border: '1px solid rgba(180,80,46,0.5)',
            borderLeft: '3px solid var(--terra)',
            background: 'var(--terra-soft)',
            borderRadius: 2,
            padding: '0.9rem 1.2rem', marginBottom: '1.75rem',
            fontSize: '0.86rem', color: 'var(--terra)',
          }}>
            {error}
          </div>
        )}

        {/* ── Step 1: Property form ─────────────────────────────────────── */}
        {step === 1 && (
          <form id="property-form" onSubmit={handlePropertySubmit}>
            <div className="panel" style={{ padding: '2.5rem 2.25rem' }}>
              <h2 className="serif" style={{ fontWeight: 600, fontSize: '1.2rem', marginBottom: '2rem', letterSpacing: '-0.01em' }}>
                Property details
              </h2>
              <div style={{ display: 'grid', gap: '1.6rem' }}>
                {field('title',         'Property title',         'text', 'e.g. Skyline Penthouse')}
                {field('description',   'Description',            'text', 'What should buyers know about it?')}
                {field('address',       'Address',                'text', '123 Main St')}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  {field('city',  'City',  'text', 'San Francisco')}
                  {field('state', 'State', 'text', 'CA')}
                </div>
                {field('price', 'Asking price (USD)', 'number', '4850000')}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                  {field('bedrooms',   'Bedrooms',    'number', '3')}
                  {field('bathrooms',  'Bathrooms',   'number', '2.5')}
                  {field('area_sqft',  'Area (sqft)', 'number', '2500')}
                </div>

                {/* Thumbnail image picker (upload vs URL) */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.6rem' }}>
                    <label className="form-label" style={{ marginBottom: 0 }}>Property thumbnail</label>
                    <div style={{ display: 'flex', gap: '1.25rem', borderBottom: '1px solid var(--rule-dark)' }}>
                      {(['upload', 'url'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setThumbMode(mode)}
                          style={{
                            padding: '0.35rem 0',
                            fontSize: '0.72rem', fontWeight: 650, letterSpacing: '0.08em', textTransform: 'uppercase',
                            border: 'none', background: 'none', cursor: 'pointer',
                            borderBottom: `2px solid ${thumbMode === mode ? 'var(--ink)' : 'transparent'}`,
                            color: thumbMode === mode ? 'var(--ink)' : 'var(--ink-faint)',
                            transition: 'color 0.15s, border-color 0.15s',
                            marginBottom: '-1px',
                          }}
                        >
                          {mode === 'upload' ? 'Upload file' : 'Paste URL'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {thumbMode === 'upload' ? (
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) setThumbnailFile(f); }}
                      onClick={() => document.getElementById('thumb-input')?.click()}
                      style={{
                        border: `1px dashed ${thumbnailFile ? 'var(--green)' : 'var(--rule-dark)'}`,
                        borderRadius: 2,
                        padding: '1.4rem 1.25rem', textAlign: 'center',
                        background: thumbnailFile ? 'rgba(47,74,60,0.04)' : 'transparent',
                        cursor: 'pointer', transition: 'all 0.2s',
                      }}
                    >
                      <input
                        id="thumb-input"
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => { const f = e.target.files?.[0]; if (f) setThumbnailFile(f); }}
                      />
                      {thumbnailFile ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', justifyContent: 'center' }}>
                          <img
                            src={URL.createObjectURL(thumbnailFile)}
                            alt="preview"
                            style={{ width: 54, height: 54, objectFit: 'cover', borderRadius: 2, border: '1px solid var(--rule)' }}
                          />
                          <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 650, fontSize: '0.9rem' }}>{thumbnailFile.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--ink-faint)' }}>
                              {(thumbnailFile.size / 1024).toFixed(1)} KB · click to replace
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div style={{ padding: '0.4rem 0' }}>
                          <div style={{ fontWeight: 650, fontSize: '0.9rem' }}>Click or drag a thumbnail image here</div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--ink-faint)', marginTop: '0.25rem' }}>
                            JPG, PNG, WEBP, GIF — up to 20 MB
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <input
                      id="field-thumbnail_url"
                      type="url"
                      placeholder="https://images.unsplash.com/photo-..."
                      value={property.thumbnail_url}
                      onChange={(e) => setProperty((p) => ({ ...p, thumbnail_url: e.target.value }))}
                      className="form-input"
                      required={thumbMode === 'url'}
                    />
                  )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  {field('agent_name',  'Agent name',  'text', 'Your name')}
                  {field('agent_email', 'Agent email', 'email', 'agent@example.com')}
                </div>
              </div>

              <div style={{ marginTop: '2.25rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn-primary" disabled={submitting} id="btn-create-property">
                  {submitting ? 'Saving…' : 'Create the listing →'}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* ── Step 2: Upload scan ───────────────────────────────────────── */}
        {step === 2 && (
          <div className="panel" style={{ padding: '2.5rem 2.25rem' }}>
            <h2 className="serif" style={{ fontWeight: 600, fontSize: '1.2rem', marginBottom: '0.5rem', letterSpacing: '-0.01em' }}>
              Upload the scan
            </h2>
            <p className="lede" style={{ fontSize: '0.85rem', marginBottom: '2rem' }}>
              A <code style={{ background: 'var(--paper-deep)', border: '1px solid var(--rule)', padding: '0.1rem 0.4rem', borderRadius: 2, fontSize: '0.8rem' }}>.splat</code> or{' '}
              <code style={{ background: 'var(--paper-deep)', border: '1px solid var(--rule)', padding: '0.1rem 0.4rem', borderRadius: 2, fontSize: '0.8rem' }}>.ply</code>{' '}
              file exported from Luma AI, Postshot, or any Gaussian Splatting tool.
            </p>

            {/* Drop zone */}
            <div
              id="splat-dropzone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) setSplatFile(f); }}
              style={{
                border: `1px dashed ${splatFile ? 'var(--green)' : 'var(--rule-dark)'}`,
                borderRadius: 2,
                padding: '3.5rem 2rem',
                textAlign: 'center',
                background: splatFile ? 'rgba(47,74,60,0.04)' : 'transparent',
                transition: 'all 0.2s',
                cursor: 'pointer',
                marginBottom: '1.75rem',
              }}
              onClick={() => document.getElementById('splat-input')?.click()}
            >
              <input
                id="splat-input"
                type="file"
                accept=".splat,.ply,.compressed"
                style={{ display: 'none' }}
                onChange={(e) => { const f = e.target.files?.[0]; if (f) setSplatFile(f); }}
              />
              {splatFile ? (
                <>
                  <div className="serif" style={{ fontWeight: 600, fontSize: '1.15rem', marginBottom: '0.3rem' }}>
                    {splatFile.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-faint)' }}>
                    {(splatFile.size / 1024 / 1024).toFixed(2)} MB · click to replace
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontWeight: 650, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                    Drag a .splat or .ply file here
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-faint)' }}>
                    or click to browse · up to 500 MB
                  </div>
                </>
              )}
            </div>

            {/* Upload progress */}
            {submitting && (
              <div style={{ marginBottom: '1.75rem' }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  fontSize: '0.76rem', color: 'var(--ink-soft)',
                  letterSpacing: '0.04em', marginBottom: '0.5rem',
                }}>
                  <span>
                    Uploading to {process.env.NEXT_PUBLIC_API_URL?.includes('localhost') ? 'local storage' : 'AWS S3'}
                  </span>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>{uploadPct}%</span>
                </div>
                <div style={{ height: 2, background: 'var(--rule)', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${uploadPct}%`,
                    background: 'var(--ink)',
                    transition: 'width 0.25s ease',
                  }} />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <button className="btn-ghost" onClick={() => setStep(3)} id="btn-skip-upload">
                Skip for now
              </button>
              <button
                className="btn-primary"
                onClick={handleUpload}
                disabled={!splatFile || submitting}
                id="btn-upload-splat"
              >
                {submitting ? `Uploading… ${uploadPct}%` : 'Upload & publish'}
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Done ───────────────────────────────────────────────── */}
        {step === 3 && (
          <div className="panel" style={{ padding: '4rem 2.5rem', textAlign: 'center' }}>
            <div style={{
              width: 44, height: 44, margin: '0 auto 1.75rem',
              border: '1px solid var(--green)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--green)',
            }}>
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M2.5 8.5 6 12 13.5 4" />
              </svg>
            </div>
            <h2 className="serif" style={{ fontWeight: 600, fontSize: '2rem', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
              Listed.
            </h2>
            <p className="lede" style={{ fontSize: '0.9rem', maxWidth: 460, margin: '0 auto 2.25rem' }}>
              {success
                ? 'The property and its 3D scan are live. Buyers can walk the interior from a browser tab right now.'
                : 'The property is live. Attach a scan anytime and the 3D tour will switch on automatically.'}
            </p>
            <div style={{ display: 'flex', gap: '0.9rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/" className="btn-primary">View all listings</Link>
              {propertyId && (
                <Link href={`/property/${propertyId}`} className="btn-ghost">This listing</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
