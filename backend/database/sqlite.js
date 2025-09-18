const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create database file
const dbPath = path.join(__dirname, 'onestop_events.db');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Create contacts table
      db.run(`
        CREATE TABLE IF NOT EXISTS contacts (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT,
          phone TEXT NOT NULL,
          event_type TEXT NOT NULL,
          event_date TEXT,
          message TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          status TEXT DEFAULT 'new'
        )
      `, (err) => {
        if (err) {
          console.error('Error creating contacts table:', err);
          reject(err);
        } else {
          console.log('✅ Contacts table created successfully');
        }
      });

      // Create index for better performance
      db.run(`
        CREATE INDEX IF NOT EXISTS idx_contacts_created_at 
        ON contacts(created_at DESC)
      `);

      db.run(`
        CREATE INDEX IF NOT EXISTS idx_contacts_status 
        ON contacts(status)
      `, (err) => {
        if (err) {
          reject(err);
        } else {
          console.log('✅ Database initialized successfully');
          resolve();
        }
      });
    });
  });
}

// Database query helper
function query(sql, params = []) {
  return new Promise((resolve, reject) => {
    if (sql.trim().toUpperCase().startsWith('SELECT')) {
      db.all(sql, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve({ rows });
        }
      });
    } else {
      db.run(sql, params, function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ 
            rows: [{ id: this.lastID, changes: this.changes }] 
          });
        }
      });
    }
  });
}

module.exports = {
  db,
  query,
  initializeDatabase
};
