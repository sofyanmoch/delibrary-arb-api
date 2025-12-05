require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bookLendingRoutes = require('./routes/bookLending');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/booklending', bookLendingRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'BookLending API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`BookLending API server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Network: ${process.env.NETWORK || 'localhost'}`);
  console.log(`Contract Address: ${process.env.CONTRACT_ADDRESS || 'Not set'}`);
});
