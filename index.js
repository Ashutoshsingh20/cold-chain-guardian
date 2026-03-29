const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

const DB_FILE = path.join(__dirname, 'data', 'db.json');
const PUBLIC_DIR = path.join(__dirname, 'public');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(PUBLIC_DIR));

// Helper function
const readDB = () => {
    if (!fs.existsSync(DB_FILE)) return { assets: [], tickets: [], energyLogs: [] };
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
};

const writeDB = (data) => {
    fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// Routes
app.get('/api/assets', (req, res) => {
    const db = readDB();
    res.json(db.assets);
});

app.post('/api/assets', (req, res) => {
    const db = readDB();
    const asset = { id: nanoid(), ...req.body };
    db.assets.push(asset);
    writeDB(db);
    res.status(201).json(asset);
});

app.get('/api/tickets', (req, res) => {
    const db = readDB();
    res.json(db.tickets);
});

app.post('/api/tickets', (req, res) => {
    const db = readDB();
    const ticket = { id: nanoid(), status: 'open', ...req.body };
    db.tickets.push(ticket);
    writeDB(db);
    res.status(201).json(ticket);
});

app.post('/api/tickets/:id/close', (req, res) => {
    const db = readDB();
    const ticket = db.tickets.find(t => t.id === req.params.id);
    if (ticket) {
        ticket.status = 'closed';
        writeDB(db);
        res.json(ticket);
    } else {
        res.status(404).json({ error: 'Ticket not found' });
    }
});

app.get('/api/energy-logs', (req, res) => {
    const db = readDB();
    res.json(db.energyLogs);
});

app.post('/api/energy-logs', (req, res) => {
    const db = readDB();
    const log = { id: nanoid(), ...req.body };
    db.energyLogs.push(log);
    writeDB(db);
    res.status(201).json(log);
});

app.get('/api/dashboard-summary', (req, res) => {
    const db = readDB();
    res.json({
        totalAssets: db.assets.length,
        openTickets: db.tickets.filter(t => t.status === 'open').length,
        closedTickets: db.tickets.filter(t => t.status === 'closed').length,
        energyLogCount: db.energyLogs.length,
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Cold Chain Guardian app running at http://localhost:${PORT}`);
});