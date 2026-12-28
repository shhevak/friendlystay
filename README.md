# 🌿 Friendlystay — Thoughtful Real Estate in Chennai & Trichy

**Friendlystay** is a handcrafted, human-centered real estate web application built for finding serene homes and rental stays exclusively in **Chennai** and **Trichy**. 

Departing completely from the corporate red, boxy, cluttered look of generic portals like MagicBricks, Friendlystay features an **earthy aesthetic** (warm terracotta, sage green, sandstone, linen cream, and editorial serif typography) that emphasizes tranquil sanctuaries, verified community hosts, and transparent living.

---

## 🏗️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide Icons, Google Fonts (`DM Serif Display` & `Plus Jakarta Sans`)
- **Backend**: FastAPI (Python 3.12), SQLAlchemy ORM, Uvicorn ASGI server
- **Database**: SQLite locally or PostgreSQL in production, with automatic table creation & realistic data seeding

---

## ⚡ Quick Start

### Option 1: One-Click Launch
Double-click:
```bat
start_friendlystay.bat
```
This automatically launches both the FastAPI backend and Vite React frontend in separate windows.

### Public Subdomain (Live Internet Link)
To share or access the website from mobile or another device via a live public subdomain:
```bat
start_subdomain.bat
```
- **Live Subdomain URL**: `https://friendlystay-havens.loca.lt`
- When prompted for the *Tunnel Password* on the first visit, enter your machine's IP (e.g. `157.51.123.224` or check `https://localtunnel.me/mytunnelpassword`).

### Option 2: Run Separately

1. **Start FastAPI Backend**:
   ```bat
   run_backend.bat
   ```
   Or manually:
   ```powershell
   python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
   ```
   - API Root: `http://127.0.0.1:8000`
   - Interactive Swagger API Docs: `http://127.0.0.1:8000/docs`

2. **Start React Frontend**:
   ```bat
   run_frontend.bat
   ```
   Or manually:
   ```powershell
   cd frontend
   npm run dev
   ```
   - Open your browser to: **`http://localhost:5173`**

---

## 🚀 Deploy to Netlify + Render

The frontend is hosted on Netlify, while the FastAPI API and PostgreSQL database run on Render. Push this project to a GitHub repository before connecting either service.

### 1. Create the Render PostgreSQL database

In Render, create a PostgreSQL database and copy its **Internal Database URL**. Keep it private.

### Migrate the existing SQLite data

The local `properties.db` currently contains 20 properties and 0 inquiries. To copy its data before deploying the backend:

1. Use a new, empty PostgreSQL database. Do not start the backend against it before migration; startup automatically seeds an empty database.
2. Install the backend dependencies locally with `python -m pip install -r requirements.txt`.
3. In PowerShell at the project root, set `DATABASE_URL` to the database's **External Database URL** (the Internal URL is only reachable from Render):
   ```powershell
   $env:DATABASE_URL = "YOUR_EXTERNAL_POSTGRESQL_URL"
   python scripts\migrate_sqlite_to_postgresql.py
   ```
4. Confirm the printed row counts. Then set the Render backend's `DATABASE_URL` to the **Internal Database URL** and deploy it.

The migration script preserves record IDs and refuses to import into populated tables. Do not share or commit either database URL.

### 2. Deploy the API to Render

Create a Render Web Service from the same GitHub repository:

- **Root Directory**: leave blank (repository root)
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
- **Environment**: Python 3
- **Environment Variables**:
  - `DATABASE_URL`: the PostgreSQL Internal Database URL
  - `CORS_ORIGINS`: `http://localhost:5173,https://YOUR-SITE.netlify.app`

Replace `YOUR-SITE` with the Netlify site name after creating it. Render's API URL ending in `.onrender.com` is the backend URL. Check that it is running by opening its `/docs` page.

### 3. Deploy the frontend to Netlify

Import the same GitHub repository into Netlify and set:

- **Base directory**: `frontend`
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Environment variable**: `VITE_API_URL` = the Render backend URL, without a trailing slash (for example, `https://YOUR-API.onrender.com`)

Deploy the site. If you use a custom domain, add it to the backend's `CORS_ORIGINS` value and redeploy the Render service.

The backend creates its tables and seeds the sample properties when it starts. New submissions and inquiries are stored in PostgreSQL; the local `properties.db` file is not automatically copied to the hosted database.

---

## 🏡 Properties Included (20 Total)

### 🌴 Chennai (10 Properties)
1. **3 BHK Luxury High-Rise Apartment in OMR** — Buy: ₹85.00 Lac (1,550 sq.ft)
2. **2 BHK Gated Community Flat in Velachery** — Buy: ₹68.00 Lac (1,050 sq.ft)
3. **4 BHK Ultra Luxury Independent Villa in Anna Nagar** — Buy: ₹3.80 Cr (3,600 sq.ft)
4. **3 BHK Sea Facing Condominium in Besant Nagar** — Buy: ₹2.40 Cr (1,850 sq.ft)
5. **2 BHK Contemporary Flat in Perungudi OMR Link** — Buy: ₹57.00 Lac (980 sq.ft)
6. **3 BHK Premium Furnished Flat in Adyar Gandhi Nagar** — Rent: ₹48,000 / month (1,650 sq.ft)
7. **2 BHK Spacious Apartment in T. Nagar** — Rent: ₹28,000 / month (1,100 sq.ft)
8. **1 BHK Compact Studio in Sholinganallur ELCOT SEZ** — Rent: ₹16,000 / month (560 sq.ft)
9. **3 BHK Family Home in Porur Near DLF IT Park** — Rent: ₹25,000 / month (1,350 sq.ft)
10. **3 BHK Heritage Style Penthouse in Alwarpet** — Rent: ₹65,000 / month (2,100 sq.ft)

### 🌾 Trichy (10 Properties)
11. **3 BHK Premium Gated Villa in Thillai Nagar** — Buy: ₹1.25 Cr (2,200 sq.ft)
12. **2 BHK Modern Apartment in K.K. Nagar** — Buy: ₹45.00 Lac (1,020 sq.ft)
13. **3 BHK Divine Living Flat in Srirangam** — Buy: ₹72.00 Lac (1,420 sq.ft)
14. **4 BHK Heritage Style Villa in Cantonment** — Buy: ₹1.65 Cr (2,800 sq.ft)
15. **2 BHK Budget-Friendly Flat on Vayalur Road** — Buy: ₹34.00 Lac (920 sq.ft)
16. **2 BHK Fully Furnished Flat in Thillai Nagar** — Rent: ₹19,000 / month (1,100 sq.ft)
17. **3 BHK Independent House for Rent in K.K. Nagar** — Rent: ₹23,000 / month (1,700 sq.ft)
18. **2 BHK Quiet Apartment in Srinivasa Nagar** — Rent: ₹13,500 / month (950 sq.ft)
19. **1 BHK Cozy Flat for Rent in Srirangam** — Rent: ₹9,000 / month (620 sq.ft)
20. **3 BHK Spacious Apartment on Karur Bypass Road** — Rent: ₹21,000 / month (1,500 sq.ft)

---

## ✨ Unique Features

- **Distinct Earthy Visual Identity**: Terracotta clay (`#C86D51`), forest sage (`#4B6652`), warm sandstone (`#D4A373`), and soft linen backgrounds (`#F8F6F0`).
- **Main Organic Search Console**:
  - Segmented **"Buy a Home"** vs **"Rent a Stay"** organic toggle.
  - Dedicated **City Switcher** (Chennai & Trichy).
  - Neighborhood autocomplete and popular locality chips.
  - **Dynamic Budget Filter** with tailored ranges for Buy (₹ Lac / Cr) vs Rent (₹ / month).
  - BHK bedroom pills (1 BHK, 2 BHK, 3 BHK, 4+ BHK).
- **Interactive Listings Sidebar**: Filter on the fly by Price, BHK, Furnishing, Possession status, and City.
- **Shortlisting**: Save favorites to your browser's local storage with instant counter.
- **Detailed Haven View**: Architectural layout, super vs carpet area, facing, floor, photo gallery, and complete amenities.
- **Connect Host & Schedule Visit**: Direct inquiries saved to the backend database.
- **List a Haven**: Post a new property in Chennai or Trichy directly to the SQLite database.
