# CreAI — Commercial Real Estate Intelligence Platform

AI-powered frontend for commercial real estate professionals. Upload lease documents, analyze clauses and risks, track portfolio metrics, explore market data, and chat with an AI assistant.

## Features

- **Authentication** — Sign up, log in, protected dashboard routes
- **Dashboard** — ROI, vacancy risk, rental yield with animated metrics and property table
- **Upload** — Drag-and-drop lease document upload with analysis pipeline
- **Analysis** — AI-extracted clauses and risk assessments
- **Market** — Interactive charts (Recharts) and clickable market map
- **Chat** — Real-time AI assistant interface with typing indicators
- **Responsive design** — Mobile-friendly with animated sidebar navigation

## Tech Stack

- React 18 + Vite
- React Router v6
- Tailwind CSS
- Framer Motion (animations)
- Recharts (data visualization)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

```bash
npm run build    # Production build
npm run preview  # Preview production build
```

## Demo Flow

1. Sign up at `/signup` with any email and password (6+ chars)
2. Explore the dashboard metrics
3. Upload a PDF/DOC at `/upload` — analysis runs automatically
4. View extracted clauses at `/analysis`
5. Explore market charts at `/market`
6. Chat with the AI assistant at `/chat`
