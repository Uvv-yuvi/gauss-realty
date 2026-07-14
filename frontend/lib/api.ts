const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function fetchProperties() {
  const res = await fetch(`${API}/properties`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Failed to fetch properties');
  return res.json();
}

export async function fetchProperty(id: string) {
  const res = await fetch(`${API}/properties/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Property not found');
  return res.json();
}

export async function createProperty(data: Record<string, unknown>) {
  const res = await fetch(`${API}/properties`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create property');
  return res.json();
}

export async function uploadSplat(propertyId: string, file: File, onProgress?: (p: number) => void) {
  const formData = new FormData();
  formData.append('splatFile', file);
  formData.append('property_id', propertyId);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API}/upload`);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve(JSON.parse(xhr.responseText));
      else reject(new Error(xhr.responseText));
    };
    xhr.onerror = () => reject(new Error('Network error'));
    xhr.send(formData);
  });
}
