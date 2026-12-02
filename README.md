# Gauss Realty — Immersive Real Estate Virtual Tour Platform

A full-stack **Proof of Concept** demonstrating the integration of **3D Gaussian Splatting** into
web-based real estate applications for photorealistic virtual tours.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router, React 19, TypeScript) |
| Backend | Node.js + Express REST API |
| Database | PostgreSQL |
| Storage | AWS S3 (with local disk fallback) |
| 3D Rendering | PlayCanvas SuperSplat Viewer + WebGL |
| 3D Formats | Gaussian Splatting (`.splat`, `.ply`, `.compressed`) |

---

## Project Structure

```text
gauss/
├── backend/   → Node.js + Express API
└── frontend/  → Next.js 16 web application
```

---

## Quick Start

### 1. Backend

```bash
cd backend

# Copy environment template and configure PostgreSQL / optional S3 credentials
cp .env.example .env

# Install dependencies
npm install

# Set up PostgreSQL database
# 1. Create database: CREATE DATABASE gauss_realestate;
# 2. Run schema: psql -U postgres -d gauss_realestate -f schema.sql
# 3. Run seed data: psql -U postgres -d gauss_realestate -f seed.sql

# Start development server
npm run dev
# → http://localhost:4000
```

### 2. Frontend

```bash
cd frontend

# Optional: configure custom backend API URL (defaults to http://localhost:4000/api)
cp .env.example .env.local

# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000
```

> **No PostgreSQL?** The frontend has built-in demo data for all 6 listings and automatically falls back to demo mode if the backend is unreachable.

---

## Key Features

- **Property Listings** — Browse curated listings in an editorial folio layout
- **3D Tour Viewer** — Interactive PlayCanvas SuperSplat WebGL walkthroughs (supports hosted SuperSplat scenes and uploaded `.ply` / `.splat` files)
- **Agent Dashboard** — Multi-step listing creation with drag-and-drop thumbnail and `.splat` / `.ply` upload + progress bar
- **REST API** — CRUD endpoints for properties and virtual tours
- **PostgreSQL** — Normalized schema with `users`, `properties`, `virtual_tours`, and `tour_sessions` tables
- **S3 or Local Storage** — Auto-detects AWS credentials; falls back to local `uploads/` directory in PoC mode

---

## Pages

| URL | Description |
|---|---|
| `/` | Home — property listings + process overview |
| `/property/[id]` | Property detail page with specs and agent card |
| `/tour/[id]` | Full-screen 3D Gaussian Splat viewer |
| `/admin` | Agent dashboard — create a listing & upload a thumbnail / `.splat` / `.ply` |

---

## API Endpoints

```text
GET    /api/health               Health check
GET    /api/properties           List all properties
GET    /api/properties/:id       Get single property + tour data
POST   /api/properties           Create property
PUT    /api/properties/:id       Update property
DELETE /api/properties/:id       Delete property
POST   /api/upload               Upload .splat / .ply file (multipart/form-data)
POST   /api/upload/image         Upload property thumbnail image (multipart/form-data)
GET    /api/upload/signed-url    Get S3 pre-signed URL (S3 mode only)
GET    /uploads/:filename        Serve locally stored uploads
```

> **Note:** This is a Proof of Concept — write and upload endpoints are unauthenticated for local demonstration. Add authentication and authorization middleware before deploying to a public environment.

---

## Database Schema

```sql
users         -- agents and admins
properties    -- listings with price, location, specs
virtual_tours -- one per property, stores splat_url + status
tour_sessions -- analytics: duration, user agent, timestamps
```
