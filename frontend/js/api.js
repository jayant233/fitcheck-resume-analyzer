// Change to your deployed backend URL after hosting on Render
const API_BASE = 'http://localhost:3000/api';

async function analyzeResume(email, resume, jd) {
  const res = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, resume, jd })
  });
  if (!res.ok) throw new Error('Analyze failed');
  return res.json();
}

async function fetchHistory(email) {
  const res = await fetch(`${API_BASE}/history?email=${encodeURIComponent(email)}`);
  if (!res.ok) throw new Error('History fetch failed');
  return res.json();
}
