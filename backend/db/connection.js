const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const db = new DatabaseSync(path.join(__dirname, 'fitcheck.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS analyses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT,
    resume_text TEXT,
    jd_text TEXT,
    score INTEGER,
    missing_keywords TEXT,
    weak_phrases TEXT,
    ai_suggestions TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;
