const express = require('express');
const connectDB = require('./db');
const userRoutes = require('../routes/userRoutes');
const errorMiddleware = require('../middleware/errorMiddleware');

const app = express();

// Connect to the database
connectDB();

// Middleware
app.use(express.json()); // Parse JSON bodies
app.use('/api/users', userRoutes); // User routes
app.use(errorMiddleware); // Error handling middleware

module.exports = app;