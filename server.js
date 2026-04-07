/**
 * @apiDefine NotFoundError
 * @apiError (404) {String} error Resource not found.
 * @apiErrorExample {json} Not Found:
 *     HTTP/1.1 404 Not Found
 *     { "error": "Ice cream not found" }
 */

/**
 * @apiDefine ServerError
 * @apiError (500) {String} error Internal server error message.
 */

const express = require('express');
const path = require('path');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================================================
// ICE CREAM ENDPOINTS
// ================================================

/**
 * @api {get} /api/icecreams Get All Ice Creams
 * @apiName GetAllIceCreams
 * @apiGroup IceCreams
 * @apiVersion 1.0.0
 * @apiDescription Returns a list of all ice cream flavors in the database.
 *
 * @apiSuccess {Object[]} icecreams List of ice cream objects.
 * @apiSuccess {Number}   icecreams.id          Unique identifier.
 * @apiSuccess {String}   icecreams.name        Name of the flavor.
 * @apiSuccess {String}   icecreams.description Short description.
 * @apiSuccess {String[]} icecreams.ingredients List of ingredients.
 * @apiSuccess {Number}   icecreams.price       Price in USD.
 * @apiSuccess {String}   icecreams.image       Image URL.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     [{ "id": 1, "name": "Vanilla Bean Dream", "description": "Classic creamy vanilla...", "ingredients": ["Milk","Cream","Sugar"], "price": 4.50, "image": "https://..." }]
 * @apiUse ServerError
 */
app.get('/api/icecreams', (req, res) => {
    db.all(`SELECT * FROM icecreams`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        const parsedRows = rows.map(row => ({ ...row, ingredients: JSON.parse(row.ingredients) }));
        res.json(parsedRows);
    });
});

/**
 * @api {get} /api/icecreams/:id Get Ice Cream by ID
 * @apiName GetIceCreamById
 * @apiGroup IceCreams
 * @apiVersion 1.0.0
 * @apiDescription Returns a single ice cream flavor by its ID.
 *
 * @apiParam {Number} id Ice cream unique ID.
 *
 * @apiSuccess {Number}   id          Unique identifier.
 * @apiSuccess {String}   name        Flavor name.
 * @apiSuccess {String}   description Short description.
 * @apiSuccess {String[]} ingredients List of ingredients.
 * @apiSuccess {Number}   price       Price in USD.
 * @apiSuccess {String}   image       Image URL.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     { "id": 1, "name": "Vanilla Bean Dream", "description": "Classic creamy vanilla...", "ingredients": ["Milk","Cream","Sugar"], "price": 4.50, "image": "https://..." }
 * @apiUse NotFoundError
 * @apiUse ServerError
 */
app.get('/api/icecreams/:id', (req, res) => {
    const id = req.params.id;
    db.get(`SELECT * FROM icecreams WHERE id = ?`, [id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: 'Ice cream not found' });
        row.ingredients = JSON.parse(row.ingredients);
        res.json(row);
    });
});

/**
 * @api {post} /api/icecreams Create a New Ice Cream
 * @apiName CreateIceCream
 * @apiGroup IceCreams
 * @apiVersion 1.0.0
 * @apiDescription Adds a new ice cream flavor to the database.
 *
 * @apiBody {String}   name         Name of the flavor.
 * @apiBody {String}   description  Short description.
 * @apiBody {String[]} ingredients  Array of ingredient strings.
 * @apiBody {Number}   price        Price in USD.
 * @apiBody {String}   image        URL of the flavor image.
 *
 * @apiSuccess (201) {Boolean} success True if created successfully.
 * @apiSuccess (201) {String}  message Confirmation message.
 * @apiSuccess (201) {Number}  id      ID of the newly created record.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 201 Created
 *     { "success": true, "message": "Ice cream created.", "id": 21 }
 *
 * @apiError (400) {String} error All fields are required.
 * @apiUse ServerError
 */
app.post('/api/icecreams', (req, res) => {
    const { name, description, price, image, ingredients } = req.body;
    if (!name || !description || !price || !image || !ingredients) {
        return res.status(400).json({ error: 'All fields are required.' });
    }
    const ingredientsJSON = JSON.stringify(ingredients);
    const stmt = db.prepare(`INSERT INTO icecreams (name, description, price, image, ingredients) VALUES (?, ?, ?, ?, ?)`);
    stmt.run([name, description, price, image, ingredientsJSON], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ success: true, message: 'Ice cream created.', id: this.lastID });
    });
    stmt.finalize();
});

/**
 * @api {put} /api/icecreams/:id Update an Ice Cream
 * @apiName UpdateIceCream
 * @apiGroup IceCreams
 * @apiVersion 1.0.0
 * @apiDescription Updates an existing ice cream flavor by its ID.
 *
 * @apiParam {Number} id Ice cream unique ID.
 *
 * @apiBody {String}   name         Updated name.
 * @apiBody {String}   description  Updated description.
 * @apiBody {String[]} ingredients  Updated ingredients array.
 * @apiBody {Number}   price        Updated price in USD.
 * @apiBody {String}   image        Updated image URL.
 *
 * @apiSuccess {Boolean} success True if updated.
 * @apiSuccess {String}  message Confirmation message.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     { "success": true, "message": "Ice cream updated successfully." }
 * @apiUse NotFoundError
 * @apiUse ServerError
 */
app.put('/api/icecreams/:id', (req, res) => {
    const id = req.params.id;
    const { name, description, price, image, ingredients } = req.body;
    const ingredientsJSON = JSON.stringify(ingredients || []);
    const stmt = db.prepare(`UPDATE icecreams SET name = ?, description = ?, price = ?, image = ?, ingredients = ? WHERE id = ?`);
    stmt.run([name, description, price, image, ingredientsJSON, id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: 'Ice cream not found' });
        res.json({ success: true, message: 'Ice cream updated successfully.' });
    });
    stmt.finalize();
});

/**
 * @api {delete} /api/icecreams/:id Delete an Ice Cream
 * @apiName DeleteIceCream
 * @apiGroup IceCreams
 * @apiVersion 1.0.0
 * @apiDescription Removes an ice cream flavor from the database by its ID.
 *
 * @apiParam {Number} id Ice cream unique ID.
 *
 * @apiSuccess {Boolean} success True if deleted.
 * @apiSuccess {String}  message Confirmation message.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     { "success": true, "message": "Ice cream deleted successfully." }
 * @apiUse NotFoundError
 * @apiUse ServerError
 */
app.delete('/api/icecreams/:id', (req, res) => {
    const id = req.params.id;
    const stmt = db.prepare(`DELETE FROM icecreams WHERE id = ?`);
    stmt.run(id, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: 'Ice cream not found' });
        res.json({ success: true, message: 'Ice cream deleted successfully.' });
    });
    stmt.finalize();
});

// ================================================
// CONTACT ENDPOINTS
// ================================================

/**
 * @api {get} /api/contact Get All Contact Messages
 * @apiName GetAllContacts
 * @apiGroup Contacts
 * @apiVersion 1.0.0
 * @apiDescription Returns all contact form submissions.
 *
 * @apiSuccess {Object[]} contacts          List of contact objects.
 * @apiSuccess {Number}   contacts.id       Unique ID.
 * @apiSuccess {String}   contacts.name     Sender name.
 * @apiSuccess {String}   contacts.email    Sender email.
 * @apiSuccess {String}   contacts.subject  Message subject.
 * @apiSuccess {String}   contacts.message  Message body.
 * @apiSuccess {String}   contacts.created_at Timestamp.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     [{ "id": 1, "name": "Alice", "email": "alice@example.com", "subject": "Query", "message": "Hello!", "created_at": "2026-04-07 10:00:00" }]
 * @apiUse ServerError
 */
app.get('/api/contact', (req, res) => {
    db.all(`SELECT * FROM contacts`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

/**
 * @api {get} /api/contact/:id Get Contact by ID
 * @apiName GetContactById
 * @apiGroup Contacts
 * @apiVersion 1.0.0
 * @apiDescription Returns a single contact message by ID.
 *
 * @apiParam {Number} id Contact unique ID.
 *
 * @apiSuccess {Number} id         Unique ID.
 * @apiSuccess {String} name       Sender name.
 * @apiSuccess {String} email      Sender email.
 * @apiSuccess {String} subject    Message subject.
 * @apiSuccess {String} message    Message body.
 * @apiSuccess {String} created_at Timestamp.
 *
 * @apiUse NotFoundError
 * @apiUse ServerError
 */
app.get('/api/contact/:id', (req, res) => {
    const id = req.params.id;
    db.get(`SELECT * FROM contacts WHERE id = ?`, [id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: 'Contact not found' });
        res.json(row);
    });
});

/**
 * @api {post} /api/contact Submit a Contact Message
 * @apiName CreateContact
 * @apiGroup Contacts
 * @apiVersion 1.0.0
 * @apiDescription Saves a new contact form submission.
 *
 * @apiBody {String} name    Sender's full name.
 * @apiBody {String} email   Sender's email address.
 * @apiBody {String} subject Message subject.
 * @apiBody {String} message Message body.
 *
 * @apiSuccess (201) {Boolean} success True if created.
 * @apiSuccess (201) {String}  message Confirmation message.
 * @apiSuccess (201) {Number}  id      ID of the new record.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 201 Created
 *     { "success": true, "message": "Contact record created.", "id": 5 }
 *
 * @apiError (400) {String} error All fields are required.
 * @apiUse ServerError
 */
app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }
    const stmt = db.prepare(`INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)`);
    stmt.run([name, email, subject, message], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ success: true, message: 'Contact record created.', id: this.lastID });
    });
    stmt.finalize();
});

/**
 * @api {put} /api/contact/:id Update a Contact Message
 * @apiName UpdateContact
 * @apiGroup Contacts
 * @apiVersion 1.0.0
 * @apiDescription Updates an existing contact record by ID.
 *
 * @apiParam {Number} id Contact unique ID.
 *
 * @apiBody {String} name    Updated name.
 * @apiBody {String} email   Updated email.
 * @apiBody {String} subject Updated subject.
 * @apiBody {String} message Updated message.
 *
 * @apiSuccess {Boolean} success True if updated.
 * @apiSuccess {String}  message Confirmation message.
 * @apiUse NotFoundError
 * @apiUse ServerError
 */
app.put('/api/contact/:id', (req, res) => {
    const id = req.params.id;
    const { name, email, subject, message } = req.body;
    const stmt = db.prepare(`UPDATE contacts SET name = ?, email = ?, subject = ?, message = ? WHERE id = ?`);
    stmt.run([name, email, subject, message, id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: 'Contact not found' });
        res.json({ success: true, message: 'Contact updated successfully.' });
    });
    stmt.finalize();
});

/**
 * @api {delete} /api/contact/:id Delete a Contact Message
 * @apiName DeleteContact
 * @apiGroup Contacts
 * @apiVersion 1.0.0
 * @apiDescription Deletes a contact record by its ID.
 *
 * @apiParam {Number} id Contact unique ID.
 *
 * @apiSuccess {Boolean} success True if deleted.
 * @apiSuccess {String}  message Confirmation message.
 * @apiUse NotFoundError
 * @apiUse ServerError
 */
app.delete('/api/contact/:id', (req, res) => {
    const id = req.params.id;
    const stmt = db.prepare(`DELETE FROM contacts WHERE id = ?`);
    stmt.run(id, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: 'Contact not found' });
        res.json({ success: true, message: 'Contact deleted successfully.' });
    });
    stmt.finalize();
});

// ------------------ STATIC FILES ------------------
app.use(express.static(path.join(__dirname, 'public')));

// 404 fallback for API routes
app.use('/api/*', (req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// ------------------ START SERVER ------------------
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
