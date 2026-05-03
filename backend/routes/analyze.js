const express = require('express');
const router = express.Router();

const db = require('../db/connection');
const { analyzeKeywords } = require('../services/keywordService');
const { findWeakPhrases } = require('../services/weakPhraseService');
const { getSuggestions } = require('../services/groqService');

router.post('/analyze', async (req, res) => {
  try {
    const { email, resume, jd } = req.body;

    if (!email || !resume || !jd) {
      return res.status(400).json({ error: 'email, resume, and jd are required' });
    }

    const { score, missingKeywords } = analyzeKeywords(resume, jd);
    const weakPhrases = findWeakPhrases(resume);
    const suggestions = await getSuggestions(resume, jd, missingKeywords);

    const stmt = db.prepare(`
      INSERT INTO analyses
      (email, resume_text, jd_text, score, missing_keywords, weak_phrases, ai_suggestions)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      email, resume, jd, score,
      JSON.stringify(missingKeywords),
      JSON.stringify(weakPhrases),
      JSON.stringify(suggestions)
    );

    res.json({ score, missingKeywords, weakPhrases, suggestions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/history', (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: 'email required' });

    const rows = db.prepare(`
      SELECT id, email, score, missing_keywords, weak_phrases, ai_suggestions, created_at
      FROM analyses WHERE email = ?
      ORDER BY created_at DESC LIMIT 50
    `).all(email);

    res.json(rows.map(r => ({
      id: r.id,
      email: r.email,
      score: r.score,
      missingKeywords: JSON.parse(r.missing_keywords || '[]'),
      weakPhrases: JSON.parse(r.weak_phrases || '[]'),
      suggestions: JSON.parse(r.ai_suggestions || '[]'),
      createdAt: r.created_at
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
