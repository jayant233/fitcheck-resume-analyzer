const WEAK_PHRASES = [
  'responsible for',
  'helped with',
  'worked on',
  'assisted in',
  'assisted with',
  'duties included',
  'in charge of',
  'tasked with',
  'participated in',
  'involved in',
  'familiar with'
];

function findWeakPhrases(resumeText) {
  const lower = resumeText.toLowerCase();
  const found = [];
  for (const phrase of WEAK_PHRASES) {
    if (lower.includes(phrase)) found.push(phrase);
  }
  return found;
}

module.exports = { findWeakPhrases };
