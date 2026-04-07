const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const initialData = require('./public/js/data.js');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        // Initialize tables
        db.serialize(() => {
            db.run(`CREATE TABLE IF NOT EXISTS icecreams (
                id INTEGER PRIMARY KEY,
                name TEXT,
                description TEXT,
                ingredients TEXT,
                price REAL,
                image TEXT
            )`);

            db.run(`CREATE TABLE IF NOT EXISTS contacts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                email TEXT,
                subject TEXT,
                message TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )`);

            // Seed data if empty
            db.get(`SELECT COUNT(*) as count FROM icecreams`, (err, row) => {
                if (row && row.count === 0) {
                    console.log('Seeding database from data.js...');
                    const stmt = db.prepare(`INSERT INTO icecreams (id, name, description, ingredients, price, image) VALUES (?, ?, ?, ?, ?, ?)`);
                    initialData.forEach(item => {
                        stmt.run([
                            item.id,
                            item.name,
                            item.description,
                            JSON.stringify(item.ingredients),
                            item.price,
                            item.image
                        ]);
                    });
                    stmt.finalize();
                    console.log('Database seeded successfully.');
                }
            });
        });
    }
});

module.exports = db;
