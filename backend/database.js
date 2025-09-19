const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create database connection
const dbPath = path.join(__dirname, 'contacts.db');
const db = new sqlite3.Database(dbPath);

// Initialize database schema
const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Create contacts table if it doesn't exist
      db.run(`
        CREATE TABLE IF NOT EXISTS contacts (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('Error creating contacts table:', err);
          reject(err);
        } else {
          console.log('Contacts table initialized successfully');
          resolve();
        }
      });
    });
  });
};

// Contact operations
const contactOperations = {
  // Get all contacts with pagination
  getContacts: (page = 1, limit = 10) => {
    return new Promise((resolve, reject) => {
      const offset = (page - 1) * limit;
      
      // Get total count
      db.get('SELECT COUNT(*) as total FROM contacts', (err, countResult) => {
        if (err) {
          reject(err);
          return;
        }

        // Get paginated contacts
        db.all(
          `SELECT * FROM contacts 
           ORDER BY created_at DESC 
           LIMIT ? OFFSET ?`,
          [limit, offset],
          (err, contacts) => {
            if (err) {
              reject(err);
            } else {
              resolve({
                contacts,
                pagination: {
                  currentPage: page,
                  totalPages: Math.ceil(countResult.total / limit),
                  totalContacts: countResult.total,
                  limit
                }
              });
            }
          }
        );
      });
    });
  },

  // Add new contact
  addContact: (contact) => {
    return new Promise((resolve, reject) => {
      const { name, email, phone } = contact;
      db.run(
        'INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)',
        [name, email, phone],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({
              id: this.lastID,
              name,
              email,
              phone,
              created_at: new Date().toISOString()
            });
          }
        }
      );
    });
  },

  // Delete contact
  deleteContact: (id) => {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM contacts WHERE id = ?', [id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
    });
  },

  // Get contact by ID
  getContactById: (id) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM contacts WHERE id = ?', [id], (err, contact) => {
        if (err) {
          reject(err);
        } else {
          resolve(contact);
        }
      });
    });
  }
};

module.exports = {
  db,
  initDatabase,
  contactOperations
};
