# Classical Portfolio — MERN Stack

A stunning portfolio website with classical aesthetics, elegant animations, and a full MERN stack backend.

## Features

- **Classical Design** — Parchment tones, burgundy & gold accents, serif typography (Playfair Display, Cormorant Garamond, Cinzel)
- **Stunning Animations** — Framer Motion scroll reveals, stagger effects, loading curtain, hover transitions, animated skill bars
- **MERN Backend** — Express API with MongoDB for projects, skills, and contact form
- **Responsive** — Mobile-first layout with elegant navigation
- **Fallback Data** — Works even without MongoDB running

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React, Vite, Tailwind CSS, Framer Motion |
| Backend  | Node.js, Express                    |
| Database | MongoDB (Mongoose)                  |

## Project Structure

```
portfoilo/
├── client/          # React frontend
│   └── src/
│       ├── components/   # UI sections
│       ├── hooks/        # Animation utilities
│       ├── services/     # API client
│       └── data/         # Fallback & profile data
├── server/          # Express API
│   ├── models/      # Mongoose schemas
│   └── routes/      # API endpoints
└── package.json     # Root scripts
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

```bash
# Install all dependencies (root, server, client)
npm run install-all
```

### Configure Environment

Copy `server/.env.example` to `server/.env` and set your MongoDB URI:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/classical-portfolio
```

### Seed Database (optional)

```bash
npm run seed
```

### Run Development

```bash
# Starts both server (port 5000) and client (port 5173)
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## API Endpoints

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | `/api/health`         | Health check         |
| GET    | `/api/projects`       | All projects         |
| GET    | `/api/projects/featured` | Featured projects |
| GET    | `/api/skills`         | All skills           |
| POST   | `/api/contact`        | Submit contact form  |

## Customization

Edit your personal info in `client/src/data/fallback.js`:

- `profile.name` — Your name
- `profile.title` — Your title
- `profile.about` — About section text
- `profile.email` — Contact email
- `profile.social` — Social links

## License

MIT
