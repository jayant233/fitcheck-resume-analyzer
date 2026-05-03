const historyForm = document.getElementById('historyForm');
const historyList = document.getElementById('historyList');

historyForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  if (!email) return;

  historyList.innerHTML = 'Loading...';

  try {
    const data = await fetchHistory(email);
    if (!data.length) {
      historyList.innerHTML = '<p>No past analyses found.</p>';
      return;
    }
    historyList.innerHTML = data.map(item => `
      <div class="history-card">
        <div class="top">
          <strong>Score: ${item.score}/100</strong>
          <span class="small">${new Date(item.createdAt).toLocaleString()}</span>
        </div>
        <div><strong>Missing:</strong> ${(item.missingKeywords || []).slice(0,8).join(', ') || '—'}</div>
        <div><strong>Weak Phrases:</strong> ${(item.weakPhrases || []).join(', ') || '—'}</div>
        <div style="margin-top:6px;"><strong>Suggestions:</strong>
          <ul style="margin-left:20px;">
            ${(item.suggestions || []).map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  } catch (err) {
    historyList.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
});
