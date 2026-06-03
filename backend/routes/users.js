// routes/users.js — Full CRUD for users
// All queries are PARAMETERIZED to prevent SQL Injection (Pillar 4)

const express = require('express');
const bcrypt  = require('bcryptjs');
const db      = require('../db');

const router = express.Router();

// ──────────────────────────────────────────────────────────
//  Helper: standard error response
// ──────────────────────────────────────────────────────────
const sendError = (res, status, message) =>
    res.status(status).json({ success: false, message });

// ══════════════════════════════════════════════════════════
//  CREATE  —  POST /api/users
//  Maps to: HTTP POST  →  SQL INSERT
// ══════════════════════════════════════════════════════════
router.post('/', async (req, res) => {
    const { name, email, password, role } = req.body;

    // --- Validate required fields ---
    if (!name || !email || !password) {
        return sendError(res, 400, 'name, email, and password are required.');
    }

    try {
        // Hash password before storing (never store plain text)
        const hashedPassword = await bcrypt.hash(password, 10);

        // Parameterized query — safe from SQL injection
        const [result] = await db.execute(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, role || 'user']
        );

        res.status(201).json({
            success: true,
            message: 'User created successfully.',
            data:    { id: result.insertId, name, email, role: role || 'user' }
        });
    } catch (err) {
        // MySQL error 1062 = duplicate entry (UNIQUE constraint)
        if (err.code === 'ER_DUP_ENTRY') {
            return sendError(res, 409, 'Email already exists.');
        }
        console.error(err);
        sendError(res, 500, 'Server error while creating user.');
    }
});

// ══════════════════════════════════════════════════════════
//  READ ALL  —  GET /api/users
//  Maps to: HTTP GET  →  SQL SELECT
// ══════════════════════════════════════════════════════════
router.get('/', async (req, res) => {
    try {
        // Never SELECT password in list queries
        const [rows] = await db.execute(
            'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC'
        );

        res.json({
            success: true,
            count:   rows.length,
            data:    rows
        });
    } catch (err) {
        console.error(err);
        sendError(res, 500, 'Server error while fetching users.');
    }
});

// ══════════════════════════════════════════════════════════
//  READ ONE  —  GET /api/users/:id
//  Maps to: HTTP GET  →  SQL SELECT WHERE
// ══════════════════════════════════════════════════════════
router.get('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const [rows] = await db.execute(
            'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?',
            [id]   // parameterized — id treated as data, never as SQL logic
        );

        if (rows.length === 0) {
            return sendError(res, 404, `User with id ${id} not found.`);
        }

        res.json({ success: true, data: rows[0] });
    } catch (err) {
        console.error(err);
        sendError(res, 500, 'Server error while fetching user.');
    }
});

// ══════════════════════════════════════════════════════════
//  UPDATE  —  PUT /api/users/:id
//  Maps to: HTTP PUT  →  SQL UPDATE
// ══════════════════════════════════════════════════════════
router.put('/:id', async (req, res) => {
    const { id }              = req.params;
    const { name, email, role } = req.body;

    if (!name && !email && !role) {
        return sendError(res, 400, 'Provide at least one field to update (name, email, role).');
    }

    try {
        // Build dynamic SET clause only for provided fields
        const fields = [];
        const values = [];

        if (name)  { fields.push('name = ?');  values.push(name);  }
        if (email) { fields.push('email = ?'); values.push(email); }
        if (role)  { fields.push('role = ?');  values.push(role);  }

        values.push(id); // for WHERE clause

        const [result] = await db.execute(
            `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
            values
        );

        if (result.affectedRows === 0) {
            return sendError(res, 404, `User with id ${id} not found.`);
        }

        res.json({ success: true, message: 'User updated successfully.' });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return sendError(res, 409, 'Email already in use by another account.');
        }
        console.error(err);
        sendError(res, 500, 'Server error while updating user.');
    }
});

// ══════════════════════════════════════════════════════════
//  DELETE  —  DELETE /api/users/:id
//  Maps to: HTTP DELETE  →  SQL DELETE
// ══════════════════════════════════════════════════════════
router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await db.execute(
            'DELETE FROM users WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return sendError(res, 404, `User with id ${id} not found.`);
        }

        res.json({ success: true, message: 'User deleted successfully.' });
    } catch (err) {
        console.error(err);
        sendError(res, 500, 'Server error while deleting user.');
    }
});

module.exports = router;
