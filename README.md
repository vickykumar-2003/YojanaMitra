# YojanaMitra (YojanaSahayak | योजना सहायक)

Multilingual AI Government Scheme Assistant built on the MERN stack with grounded RAG retrieval and deterministic eligibility checks.

## Prerequisites
- Node.js 20+ (tested on Node v24.15.0)
- npm 10+
- MongoDB Atlas cluster URI

## Environment Setup
Copy `.env.example` to `.env` (or `server/.env` and `client/.env`) and fill in your local values:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/yojanamitra?retryWrites=true&w=majority
JWT_ACCESS_SECRET=replace_with_strong_random_secret_min_32_chars
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## Install & Run Locally

```bash
# Install root, server, and client dependencies
npm install
npm --prefix server install
npm --prefix client install

# Seed clearly labelled DEMO schemes for local development (blocked in production)
npm --prefix server run seed:demo

# Start backend (5000) and frontend (5173) concurrently
npm run dev
```

## Lint, Test & Build

```bash
npm run lint
npm run test
npm run build
```

## Implemented API Routes (Days 1–2)

### Health & Auth
- `GET /api/v1/health` — Service and MongoDB connection status
- `POST /api/v1/auth/register` — Register a new user (`role: 'user'`)
- `POST /api/v1/auth/login` — Authenticate and receive JWT
- `GET /api/v1/auth/me` — Get current authenticated user profile (Bearer JWT)

### Schemes & Admin Workflow
- `GET /api/v1/schemes` — Public listing of `published` schemes (supports `q`, `state`, `category`, `level`, `ministry`, `page`, `limit`)
- `GET /api/v1/schemes/:id` — Public detail view for a `published` scheme
- `GET /api/v1/schemes/admin/all` — Admin/superadmin listing across all statuses
- `POST /api/v1/schemes` — Admin/superadmin create scheme (`draft`)
- `PATCH /api/v1/schemes/:id` — Admin/superadmin update scheme
- `PATCH /api/v1/schemes/:id/status` — Admin/superadmin transition status (`draft` / `review` / `published` / `archived`)

### Family Profiles (Authenticated & Ownership-Checked)
- `GET /api/v1/family-members` — List current user's family members
- `POST /api/v1/family-members` — Add a family member
- `GET /api/v1/family-members/:id` — Get a family member owned by current user
- `PATCH /api/v1/family-members/:id` — Update a family member owned by current user
- `DELETE /api/v1/family-members/:id` — Delete a family member owned by current user
