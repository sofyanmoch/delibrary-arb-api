const express = require('express');
const router = express.Router();
const contractService = require('../services/contractService');

/**
 * @route   GET /api/booklending/leaderboard
 * @desc    Get top lenders leaderboard
 * @access  Public
 * @query   limit (optional) - Maximum number of results (default: 10)
 */
router.get('/leaderboard', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    if (limit < 1 || limit > 100) {
      return res.status(400).json({
        success: false,
        error: 'Limit must be between 1 and 100'
      });
    }

    const result = await contractService.getLeaderboard(limit);
    res.json(result);
  } catch (error) {
    console.error('Error in /leaderboard:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch leaderboard',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/booklending/leaderboard/borrowers
 * @desc    Get top borrowers leaderboard
 * @access  Public
 * @query   limit (optional) - Maximum number of results (default: 10)
 */
router.get('/leaderboard/borrowers', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    if (limit < 1 || limit > 100) {
      return res.status(400).json({
        success: false,
        error: 'Limit must be between 1 and 100'
      });
    }

    const result = await contractService.getTopBorrowers(limit);
    res.json(result);
  } catch (error) {
    console.error('Error in /leaderboard/borrowers:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch top borrowers',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/booklending/total-books
 * @desc    Get total number of books
 * @access  Public
 */
router.get('/total-books', async (req, res) => {
  try {
    const result = await contractService.getTotalBooks();
    res.json(result);
  } catch (error) {
    console.error('Error in /total-books:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch total books',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/booklending/total-loans
 * @desc    Get total number of loans
 * @access  Public
 */
router.get('/total-loans', async (req, res) => {
  try {
    const result = await contractService.getTotalLoans();
    res.json(result);
  } catch (error) {
    console.error('Error in /total-loans:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch total loans',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/booklending/statistics
 * @desc    Get all statistics (books and loans)
 * @access  Public
 */
router.get('/statistics', async (req, res) => {
  try {
    const result = await contractService.getStatistics();
    res.json(result);
  } catch (error) {
    console.error('Error in /statistics:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch statistics',
      message: error.message
    });
  }
});

/**
 * @route   GET /api/booklending/status
 * @desc    Check service status
 * @access  Public
 */
router.get('/status', (req, res) => {
  const isReady = contractService.isReady();
  res.json({
    success: true,
    status: isReady ? 'ready' : 'not ready',
    contractInitialized: isReady,
    contractAddress: process.env.CONTRACT_ADDRESS || 'Not set'
  });
});

module.exports = router;
