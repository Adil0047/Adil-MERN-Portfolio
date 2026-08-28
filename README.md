# Adil Naeem - MERN Developer Portfolio

A JavaScript-only portfolio with a React/Vite frontend and an Express/MongoDB backend. The repository is configured as one Vercel project: the frontend is served from `/`, and the Express API is served from `/api/*` on the same domain.

The existing futuristic interface, responsive layout, Three.js background, portfolio content, contact form, and JWT-protected admin dashboard are preserved.

## Stack

- React, Vite, React Router, Tailwind CSS v4, Framer Motion
- Three.js, React Three Fiber, Drei
- Node.js, Express, MongoDB, Mongoose
- JWT, bcryptjs, Helmet, CORS, rate limiting, express-validator
- JavaScript and JSX only

## Project structure

```text
mern-developer-portfolio/
├── api/
│   └── index.js              # Vercel serverless Express entry point
├── client/                   # React + Vite frontend
│   ├── public/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── server/                   # Express application, models, routes, and scripts
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── app.js
│   ├── server.js
│   └── .env.example
├── package.json              # Root workspace and development commands
└── vercel.json               # One-project Vercel configuration
```

## Local setup

Requirements: Node.js 20 or newer and a MongoDB connection string.

1. Install every workspace from the repository root:

   ```bash
   npm install
   ```

2. Create local environment files:

   ```bash
   cp client/.env.example client/.env
   cp server/.env.example server/.env
   ```

3. **Before running the seed command**, open `server/.env` and set these values:

   ```env
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_random_secret_with_at_least_32_characters
   ADMIN_EMAIL=your_admin_email
   ADMIN_PASSWORD=your_admin_password_with_at_least_12_characters
   ```

   Keep `VITE_API_URL=http://localhost:8000` in `client/.env`. If your MongoDB Atlas cluster is not ready yet, skip `npm run seed:admin` until it is configured.

4. Create or update the admin account after completing `server/.env`:

   ```bash
   npm run seed:admin
   ```

5. Start the frontend and backend together:

   ```bash
   npm run dev
   ```

The frontend runs on `http://localhost:5173`; the API runs on `http://localhost:8000`.

On Windows, extract the project into a new empty folder before running `npm install`. This prevents stale native Vite packages from an older installation being reused.

Individual commands are also available:

```bash
npm run dev:client
npm run dev:server
```

## Environment variables

### Frontend (`client/.env` and Vercel)

| Variable | Value | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | Local: `http://localhost:8000` | The client adds `/api` automatically |
| `VITE_API_URL` | Vercel: `/api` | Uses the same Vercel domain in production |

### Backend (`server/.env` and Vercel)

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string including a database name |
| `JWT_SECRET` | Yes | Random JWT signing secret of at least 32 characters |
| `JWT_EXPIRES_IN` | No | Token lifetime; defaults to `2h` |
| `CLIENT_URLS` | No for same-origin Vercel | Comma-separated additional allowed frontend origins |
| `PORT` | Local only | Express port; defaults to `8000` |
| `ADMIN_EMAIL` | Local seeding only | Admin email used by the seed script |
| `ADMIN_PASSWORD` | Local seeding only | Admin password; minimum 12 characters |

Never commit `.env` files, MongoDB credentials, JWT secrets, or admin passwords.

## Admin setup

After MongoDB is configured, seed the admin locally:

```bash
npm run seed:admin
```

The root command uses `server/.env`. The token is stored in browser `sessionStorage`, sent as a Bearer token, and cleared when the tab session ends or the token expires.

Optionally seed the verified portfolio projects:

```bash
npm run seed:projects
```

## API routes

```text
GET    /api/health
POST   /api/auth/login

GET    /api/projects
GET    /api/projects/:id
POST   /api/projects          Admin JWT required
PUT    /api/projects/:id      Admin JWT required
DELETE /api/projects/:id      Admin JWT required

POST   /api/contact
GET    /api/contact           Admin JWT required
PATCH  /api/contact/:id/read  Admin JWT required
DELETE /api/contact/:id       Admin JWT required
```

`/api/health` does not require MongoDB, so it can confirm that the function is running while Atlas is still being configured. Database-backed routes return a controlled server error until `MONGODB_URI` is set.

## Production verification

From the repository root:

```bash
npm run verify
```

This builds the Vite production bundle and checks the syntax of all backend JavaScript files. The frontend build can also be run directly:

```bash
cd client
npm run build
```

## Deploy one project to Vercel

Import the repository once and use these project settings:

| Setting | Value |
| --- | --- |
| Root Directory | `.` (repository root) |
| Framework Preset | `Vite` |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `client/dist` |
| Node.js | `20.x` or newer |

Add these Vercel environment variables to Production and Preview as appropriate:

```text
VITE_API_URL=/api
MONGODB_URI=<your MongoDB Atlas URI>
JWT_SECRET=<a unique random secret of at least 32 characters>
JWT_EXPIRES_IN=2h
CLIENT_URLS=<optional comma-separated additional origins>
```

Do not add `ADMIN_EMAIL` or `ADMIN_PASSWORD` to Vercel. Seed the production Atlas database from a trusted local machine using temporary values in `server/.env`, then remove those values when finished.

The root `vercel.json` routes `/api/*` to the Express function before applying the SPA fallback. Refreshes on `/about`, `/projects`, `/contact`, and `/admin` therefore load React Router correctly, while API requests are never sent to `index.html`.

After deployment, verify:

```text
https://your-domain.example/
https://your-domain.example/api/health
https://your-domain.example/admin
```

MongoDB Atlas must permit connections from Vercel. Use a least-privilege database user and never expose its URI to the frontend.
