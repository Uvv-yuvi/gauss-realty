# 🏡 Gauss Realty — Immersive Real Estate Virtual Tour Platform

A full-stack **Proof of Concept** demonstrating the integration of 3D Gaussian Splatting into
web-based real estate applications for photorealistic virtual tours.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router, TypeScript) |
| Backend  | Node.js + Express REST API |
| Database | PostgreSQL |
| Storage  | AWS S3 (or local disk fallback) |
| 3D Rendering | PlayCanvas Engine + WebGL |
| 3D Format | Gaussian Splatting (.splat / .ply) |

---

## Project Structure

```
d:/gauss/
├── backend/   → Node.js + Express API
└── frontend/  → Next.js 14 app
```

---

## Quick Start

### 1. Backend

```powershell
cd backend
# Copy env
copy .env.example .env
# Edit .env with your PostgreSQL credentials (or use defaults)

# Install deps (already done)
npm install

# Set up PostgreSQL database
# 1. Create database: CREATE DATABASE gauss_realestate;
# 2. Run schema: psql -U postgres -d gauss_realestate -f schema.sql
# 3. Run seed data: psql -U postgres -d gauss_realestate -f seed.sql

# Start server
npm run dev
# → http://localhost:4000
```

### 2. Frontend

```powershell
cd frontend
npm run dev
# → http://localhost:3000
```

> **No PostgreSQL?** The frontend has demo data built-in — it works without the backend!

---

## Key Features

- 🏡 **Property Listings** — Browse premium properties with filters
- 🎮 **3D Tour Viewer** — PlayCanvas + WebGL Gaussian Splat renderer
- ⬆️ **Agent Dashboard** — Upload .splat files with drag & drop + progress bar
- 🔗 **REST API** — Full CRUD for properties and virtual tours
- 🗄️ **PostgreSQL** — Normalized schema with property, tour, and session tables
- ☁️ **S3 or Local** — Auto-detects AWS credentials; falls back to local disk storage

---

## Pages

| URL | Description |
|---|---|
| `/` | Home — property listings + tech showcase |
| `/property/[id]` | Property detail page with agent card |
| `/tour/[id]` | Full-screen 3D Gaussian Splat viewer |
| `/admin` | Agent dashboard — list a property & upload .splat |

---

## API Endpoints

```
GET    /api/health               Health check
GET    /api/properties           List all properties
GET    /api/properties/:id       Get single property + tour data
POST   /api/properties           Create property
PUT    /api/properties/:id       Update property
DELETE /api/properties/:id       Delete property
POST   /api/upload               Upload .splat file (multipart/form-data)
GET    /api/upload/signed-url    Get S3 pre-signed URL (S3 mode only)
GET    /uploads/:filename        Serve locally stored splat files
```

---

## Database Schema

```sql
users         -- agents and admins
properties    -- listings with price, location, specs
virtual_tours -- one per property, stores splat_url + status
tour_sessions -- analytics: duration, user agent, timestamps
```

---

## Running Without PostgreSQL

The frontend includes demo data for all 6 properties. It automatically falls back to demo mode
if the backend is unreachable. The 3D tour demo loads a public Gaussian Splat scene.

---

## Resume Keywords

> Next.js · Node.js · PostgreSQL · AWS S3 / Object Storage · PlayCanvas Engine · WebGL · CORS Configuration · 3D Gaussian Splatting · REST API · TypeScript · Multer · Pre-signed URLs
