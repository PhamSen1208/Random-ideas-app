require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 8000;
const connectDB = require('./config/db');

//Static folder
app.use(express.static(path.join(__dirname, 'public')));

// Middleware JSON
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//Cors middleware
app.use(cors({
    origin: ['http://localhost:8001', 'http://localhost:3000'],
    credentials: true,
}));

// Routes
const ideasRouter = require('./routes/ideas');
app.use('/api/ideas', ideasRouter);

// Start server after DB connects to avoid silent failures
const start = async () => {
    try {
        await connectDB();
        app.listen(port, () => console.log(`Server đang chạy ở http://localhost:${port}`));
    } catch (err) {
        console.error('Không thể kết nối MongoDB:', err.message);
        process.exit(1);
    }
};

start();
