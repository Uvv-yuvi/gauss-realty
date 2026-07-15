'use client';

import { useState } from 'react';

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
    } catch (err: any) {
      setError(err.message || 'Failed to create property. Is the backend running?');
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
      <label className="form-label">{label}</label>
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
    { label: 'Property Info', done: step > 1 },
    { label: 'Upload Splat',  done: step > 2 },
    { label: 'Complete',      done: step > 3 },
  ];

  return (
    <div style={{ paddingTop: 80, minHeight: '100vh', maxWidth: 820, margin: '0 auto', padding: '100px 2rem 4rem' }}>

      {/* Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <span className="tag" style={{ marginBottom: '1rem', display: 'inline-block' }}>Agent Dashboard</span>
        <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>
          List a Property
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', marginTop: '0.5rem' }}>
          Create a listing and upload a Gaussian Splat scene for an immersive virtual tour.
        </p>
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '3rem' }}>
        {steps.map((s, i) => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: i < steps.length - 1 ? 1 : undefined }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '0.8rem',
              background: s.done ? 'linear-gradient(135deg,#6c63ff,#c471ed)' : step === i + 1 ? 'rgba(108,99,255,0.2)' : 'rgba(255,255,255,0.05)',
              border: step === i + 1 ? '2px solid #6c63ff' : '2px solid transparent',
              color: s.done ? 'white' : step === i + 1 ? '#a8a3ff' : 'rgba(255,255,255,0.3)',
            }}>
              {s.done ? '✓' : i + 1}
            </div>
            <span style={{ fontSize: '0.85rem', color: step === i + 1 ? 'white' : 'rgba(255,255,255,0.35)', fontWeight: step === i + 1 ? 600 : 400 }}>
              {s.label}
            </span>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: 1, background: s.done ? 'rgba(108,99,255,0.5)' : 'rgba(255,255,255,0.08)', marginLeft: '0.5rem' }} />
            )}
          </div>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div style={{
          background: 'rgba(255,80,80,0.1)', border: '1px solid rgba(255,80,80,0.3)',
          borderRadius: 12, padding: '1rem 1.25rem', marginBottom: '1.5rem',
          fontSize: '0.875rem', color: '#ff8870',
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* ── Step 1: Property Form ─────────────────────────────────────── */}
      {step === 1 && (
        <form id="property-form" onSubmit={handlePropertySubmit}>
          <div className="glass-card" style={{ borderRadius: '1.25rem', padding: '2rem' }}>
            <h2 style={{ fontWeight: 700, marginBottom: '1.75rem', fontSize: '1.05rem' }}>Property Details</h2>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              {field('title',         'Property Title',         'text', 'e.g. Skyline Penthouse')}
              {field('description',   'Description',            'text', 'Describe the property...')}
              {field('address',       'Address',                'text', '123 Main St')}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {field('city',  'City',  'text', 'San Francisco')}
                {field('state', 'State', 'text', 'CA')}
              </div>
              {field('price', 'Asking Price (USD)', 'number', '4850000')}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                {field('bedrooms',   'Bedrooms',    'number', '3')}
                {field('bathrooms',  'Bathrooms',   'number', '2.5')}
                {field('area_sqft',  'Area (sqft)', 'number', '2500')}
              </div>

              {/* Thumbnail Image Picker (Upload vs URL) */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <label className="form-label" style={{ marginBottom: 0 }}>Property Thumbnail</label>
                  <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '2px', borderRadius: 8 }}>
                    <button
                      type="button"
                      onClick={() => setThumbMode('upload')}
                      style={{
                        padding: '4px 10px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600, border: 'none', cursor: 'pointer',
                        background: thumbMode === 'upload' ? '#6c63ff' : 'transparent',
                        color: thumbMode === 'upload' ? '#fff' : 'rgba(255,255,255,0.5)',
                        transition: 'all 0.2s',
                      }}
                    >
                      📁 Upload File
                    </button>
                    <button
                      type="button"
                      onClick={() => setThumbMode('url')}
                      style={{
                        padding: '4px 10px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600, border: 'none', cursor: 'pointer',
                        background: thumbMode === 'url' ? '#6c63ff' : 'transparent',
                        color: thumbMode === 'url' ? '#fff' : 'rgba(255,255,255,0.5)',
                        transition: 'all 0.2s',
                      }}
                    >
                      🔗 Paste URL
                    </button>
                  </div>
                </div>

                {thumbMode === 'upload' ? (
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) setThumbnailFile(f); }}
                    onClick={() => document.getElementById('thumb-input')?.click()}
                    style={{
                      border: `2px dashed ${thumbnailFile ? '#6c63ff' : 'rgba(255,255,255,0.15)'}`,
                      borderRadius: '0.75rem', padding: '1.25rem', textAlign: 'center',
                      background: thumbnailFile ? 'rgba(108,99,255,0.08)' : 'rgba(255,255,255,0.02)',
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center' }}>
                        <img
                          src={URL.createObjectURL(thumbnailFile)}
                          alt="preview"
                          style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8, border: '1px solid rgba(255,255,255,0.2)' }}
                        />
                        <div style={{ textAlign: 'left' }}>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#fff' }}>{thumbnailFile.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>
                            {(thumbnailFile.size / 1024).toFixed(1)} KB · Click to replace
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div style={{ padding: '0.5rem 0' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>🖼️</div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#fff' }}>Click or drag & drop thumbnail image</div>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.2rem' }}>Supports JPG, PNG, WEBP, GIF (Max 20 MB)</div>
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
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {field('agent_name',  'Agent Name',  'text', 'Your Name')}
                {field('agent_email', 'Agent Email', 'email', 'agent@example.com')}
              </div>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn-primary" disabled={submitting} id="btn-create-property">
                <span>{submitting ? 'Saving…' : 'Create Property →'}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* ── Step 2: Upload Splat ────────────────────────────────────────── */}
      {step === 2 && (
        <div className="glass-card" style={{ borderRadius: '1.25rem', padding: '2rem' }}>
          <h2 style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '1.05rem' }}>Upload Gaussian Splat</h2>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', marginBottom: '2rem' }}>
            Upload a <code style={{ background: 'rgba(108,99,255,0.15)', padding: '0.1rem 0.4rem', borderRadius: 4 }}>.splat</code> or{' '}
            <code style={{ background: 'rgba(108,99,255,0.15)', padding: '0.1rem 0.4rem', borderRadius: 4 }}>.ply</code> file exported from 3D Gaussian Splatting tools (Luma AI, Postshot, Gaussian Splatting CUDA, etc.)
          </p>

          {/* Drop zone */}
          <div
            id="splat-dropzone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) setSplatFile(f); }}
            style={{
              border: `2px dashed ${splatFile ? '#6c63ff' : 'rgba(255,255,255,0.15)'}`,
              borderRadius: '1rem',
              padding: '3rem 2rem',
              textAlign: 'center',
              background: splatFile ? 'rgba(108,99,255,0.07)' : 'transparent',
              transition: 'all 0.3s',
              cursor: 'pointer',
              marginBottom: '1.5rem',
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
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>✅</div>
                <div style={{ fontWeight: 700 }}>{splatFile.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.35rem' }}>
                  {(splatFile.size / 1024 / 1024).toFixed(2)} MB
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📁</div>
                <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Drag & drop your .splat file here</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)' }}>or click to browse · Max 500 MB</div>
              </>
            )}
          </div>

          {/* Upload progress */}
          {submitting && (
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.5rem' }}>
                <span>Uploading to {process.env.NEXT_PUBLIC_API_URL?.includes('localhost') ? 'local storage' : 'AWS S3'}…</span>
                <span>{uploadPct}%</span>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', width: `${uploadPct}%`,
                  background: 'linear-gradient(90deg, #6c63ff, #c471ed)',
                  transition: 'width 0.3s',
                  borderRadius: 999,
                }} />
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
            <button className="btn-ghost" onClick={() => setStep(3)} id="btn-skip-upload">
              Skip (no splat yet)
            </button>
            <button
              className="btn-primary"
              onClick={handleUpload}
              disabled={!splatFile || submitting}
              id="btn-upload-splat"
            >
              <span>{submitting ? `Uploading… ${uploadPct}%` : '⬆ Upload & Publish'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: Success ─────────────────────────────────────────────── */}
      {step === 3 && (
        <div className="glass-card" style={{
          borderRadius: '1.25rem', padding: '3rem 2rem', textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(108,99,255,0.1), rgba(196,113,237,0.08))',
          border: '1px solid rgba(108,99,255,0.25)',
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🎉</div>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.75rem', marginBottom: '1rem' }}>
            Property Listed!
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '2rem', lineHeight: 1.6 }}>
            {success
              ? 'Your property and 3D tour have been published. Buyers can now take an immersive Gaussian Splat walkthrough.'
              : 'Your property has been listed. You can upload a Gaussian Splat file later to enable the 3D tour.'}
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/" className="btn-primary" style={{ textDecoration: 'none' }}>
              <span>View All Listings</span>
            </a>
            {propertyId && (
              <a href={`/property/${propertyId}`} className="btn-ghost" style={{ textDecoration: 'none' }}>
                View This Listing
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
