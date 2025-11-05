const express = require('express');
const { body } = require('express-validator');
const {
  getAllPapers,
  getPaperById,
  createPaper,
  updatePaper,
  deletePaper,
  getPaperCategories,
  incrementDownloadCount
} = require('../controllers/paperController');
const { protect, adminOnly, optionalAuth } = require('../middleware/authMiddleware');
const { apiLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

// Validation rules
const paperValidation = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Title must be between 5 and 200 characters'),
  body('abstract')
    .trim()
    .isLength({ min: 50, max: 2000 })
    .withMessage('Abstract must be between 50 and 2000 characters'),
  body('year')
    .isInt({ min: 1900, max: new Date().getFullYear() + 5 })
    .withMessage('Please provide a valid year'),
  body('category')
    .isIn([
      'Computer Science',
      'Data Science',
      'Artificial Intelligence',
      'Machine Learning',
      'Software Engineering',
      'Cybersecurity',
      'Blockchain',
      'Internet of Things',
      'Mobile Development',
      'Web Development',
      'Other'
    ])
    .withMessage('Please select a valid category'),
  body('pdfUrl')
    .isURL()
    .withMessage('Please provide a valid PDF URL')
    .matches(/\.(pdf)$/i)
    .withMessage('URL must point to a PDF file'),
  body('authors')
    .optional()
    .isArray()
    .withMessage('Authors must be an array'),
  body('keywords')
    .optional()
    .isArray()
    .withMessage('Keywords must be an array'),
  body('isPublished')
    .optional()
    .isBoolean()
    .withMessage('Published status must be a boolean')
];

// Public routes
router.get('/', apiLimiter, getAllPapers);
router.get('/categories', getPaperCategories);
router.get('/:id', optionalAuth, getPaperById);
router.post('/:id/download', incrementDownloadCount);

// Admin only routes
router.post('/', protect, adminOnly, paperValidation, createPaper);
router.put('/:id', protect, adminOnly, paperValidation, updatePaper);
router.delete('/:id', protect, adminOnly, deletePaper);

module.exports = router;