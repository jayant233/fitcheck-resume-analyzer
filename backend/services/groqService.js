const fetch = require('node-fetch');

async function getSuggestions(resumeText, jdText, missingKeywords) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return ['API key not configured.'];

  const prompt = `You are a resume coach. Compare the resume to the job description.

JOB DESCRIPTION:
${jdText}

RESUME:
${resumeText}

MISSING KEYWORDS: ${missingKeywords.join(', ')}

Give exactly 3 short, specific suggestions to improve the resume.
Return ONLY a JSON array of 3 strings. No markdown, no extra text.
Example: ["suggestion 1", "suggestion 2", "suggestion 3"]`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 300,
        temperature: 0.7
      })
    });

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content || '';
    const cleaned = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [cleaned];
  } catch (err) {
    console.error('Groq error:', err.message);
    return ['Could not fetch AI suggestions. Try again later.'];
  }
}

module.exports = { getSuggestions };