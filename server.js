const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Fallback Routes for frontend views
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// Mock AI Chat Endpoint for Initial Testing
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }
    // Simple placeholder response until API keys are wired
    res.json({ reply: `Hello! I received your message: "${message}". The AI brain will be fully linked up soon!` });
});

// Start Server
app.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(`🚀 Chatbot Server running on http://localhost:${PORT}`);
    console.log(`=============================================`);
});