# TechLearn

TechLearn is a full-stack educational platform for delivering structured course content through a modern web interface.

## Requirements

- Node.js 18+
- MongoDB (local or Atlas)

## Quick start

1. Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

2. Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
npm run dev
```

## Environment variables

Backend `.env` (minimum):
```env
MONGODB_URI=your-connection-string
PORT=5000
```

Frontend `.env` (minimum):
```env
VITE_API_URL=http://localhost:5000
```

## Scripts

Backend:
- `npm run dev` — start API in dev mode
- `npm start` — start API in prod mode

Frontend:
- `npm run dev` — start web app in dev mode
- `npm run build` — build web app for production
