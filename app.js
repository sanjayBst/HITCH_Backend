require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');

// Initialize Express
const app = express();

// Connect to Database
connectDB();

// Global Middlewares
app.use(cors());
app.use(express.json());

// Basic Sanity/Health Check Route
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'Hitch Backend API is running successfully!',
    timestamp: new Date().toISOString()
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
