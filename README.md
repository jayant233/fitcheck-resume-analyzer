# FitCheck — AI Resume Analyzer

Full-stack resume analyzer. Paste resume + job description → get match score, missing keywords, weak phrases, and 3 AI suggestions.

## Stack
- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: Node.js, Express
- Database: SQLite (zero-config, file-based)
- AI: Google Gemini API (free tier)

## Local Setup

### 1. Install backend
```bash
cd backend
npm install
cp .env.example .env
```

### 2. Get Gemini API Key
- Go to [aistudio.google.com](https://aistudio.google.com)
- Click "Get API Key"
- Paste into `backend/.env` as `GEMINI_API_KEY`

### 3. Run backend
```bash
npm start
```
Database file (`fitcheck.db`) is created automatically on first run.

### 4. Run frontend
- Open `frontend/index.html` directly in browser
- OR use VS Code "Live Server" extension

## Test
- `http://localhost:3000` → "Server is running"
- Open `frontend/index.html` → fill form → click Analyze

## Deploy
- Backend: Render (root: `backend`)
- Frontend: Vercel (root: `frontend`)
- Update `API_BASE` in `frontend/js/api.js` to your Render URL
