const STOP_WORDS = new Set([
  'a','an','the','and','or','but','if','then','of','to','in','on','at','by','for',
  'with','from','is','are','was','were','be','been','being','have','has','had','do',
  'does','did','will','would','should','could','can','may','might','must','shall',
  'i','me','my','we','our','you','your','he','she','it','they','them','this','that',
  'these','those','as','about','into','through','during','before','after','above',
  'below','up','down','out','off','over','under','again','further','more','most',
  'other','some','such','no','nor','not','only','own','same','so','than','too','very',
  's','t','just','don','now','also'
]);

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .split(/\s+/)
    .map(w => w.replace(/^[.-]+|[.-]+$/g, ''))
    .filter(w => w.length > 2 && !STOP_WORDS.has(w));
}

function extractKeywords(text) {
  return [...new Set(tokenize(text))];
}

function analyzeKeywords(resumeText, jdText) {
  const resumeWords = new Set(extractKeywords(resumeText));
  const jdWords = extractKeywords(jdText);

  const matched = jdWords.filter(w => resumeWords.has(w));
  const missing = jdWords.filter(w => !resumeWords.has(w));

  const score = jdWords.length === 0
    ? 0
    : Math.round((matched.length / jdWords.length) * 100);

  return {
    score,
    missingKeywords: missing.slice(0, 20),
    matchedCount: matched.length,
    totalJdKeywords: jdWords.length
  };
}

module.exports = { analyzeKeywords };
