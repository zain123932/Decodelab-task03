// server.js — Entry point for the User Management API
require('dotenv').config();

const express    = require('express');
const cors       = require('cors');
const userRoutes = require('./routes/users');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ─────────────────────────────────────────────
app.use(cors());                        // allow cross-origin requests
app.use(express.json());                // parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────────────────
app.use('/api/users', userRoutes);

// Health check
app.get('/', (req, res) => {
    res.json({
        message: '🚀 User Management API is running',
        version: '1.0.0',
        endpoints: {
            'GET    /api/users':     'Get all users',
            'GET    /api/users/:id': 'Get one user',
            'POST   /api/users':     'Create user',
            'PUT    /api/users/:id': 'Update user',
            'DELETE /api/users/:id': 'Delete user',
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found.' });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ success: false, message: 'Internal server error.' });
});

// ── Start ─────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n🌐  Server running at http://localhost:${PORT}`);
    console.log(`📋  API docs:       http://localhost:${PORT}/\n`);
});
