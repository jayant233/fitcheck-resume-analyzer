const form = document.getElementById('analyzeForm');
const loading = document.getElementById('loading');
const result = document.getElementById('result');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const resume = document.getElementById('resume').value.trim();
  const jd = document.getElementById('jd').value.trim();

  if (!email || !resume || !jd) return;

  result.classList.add('hidden');
  loading.classList.remove('hidden');
  submitBtn.disabled = true;

  try {
    const data = await analyzeResume(email, resume, jd);
    renderResult(data);
  } catch (err) {
    result.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
    result.classList.remove('hidden');
  } finally {
    loading.classList.add('hidden');
    submitBtn.disabled = false;
  }
});

function renderResult(data) {
  const missing = (data.missingKeywords || [])
    .map(k => `<span class="tag">${k}</span>`).join('') || '<em>None</em>';

  const weak = (data.weakPhrases || [])
    .map(k => `<span class="tag weak">${k}</span>`).join('') || '<em>None</em>';

  const suggestions = (data.suggestions || [])
    .map(s => `<div class="suggestion">${s}</div>`).join('');

  result.innerHTML = `
    <div class="score-box">
      <div class="score-num">${data.score}</div>
      <div class="score-label">Match Score / 100</div>
    </div>
    <div class="section">
      <h3>Missing Keywords</h3>
      <div>${missing}</div>
    </div>
    <div class="section">
      <h3>Weak Phrases in Your Resume</h3>
      <div>${weak}</div>
    </div>
    <div class="section">
      <h3>AI Suggestions</h3>
      <div>${suggestions}</div>
    </div>
  `;
  result.classList.remove('hidden');
}
