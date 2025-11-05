const express = require('express');
const { body } = require('express-validator');
const {
  createBooking,
  getUserBookings,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  updateBooking,
  deleteBooking,
  getServiceTypes
} = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { bookingLimiter, apiLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

// Validation rules
const bookingValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('researchTopic')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Research topic must be between 5 and 200 characters'),
  body('description')
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Description must be between 20 and 1000 characters'),
  body('preferredDate')
    .isISO8601()
    .toDate()
    .custom((value) => {
      if (value <= new Date()) {
        throw new Error('Preferred date must be in the future');
      }
      return true;
    }),
  body('serviceType')
    .isIn([
      'Research Consultation',
      'Paper Review',
      'Literature Review',
      'Data Analysis',
      'Research Methodology',
      'Writing Assistance',
      'Other'
    ])
    .withMessage('Please select a valid service type'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Please select a valid priority'),
  body('estimatedDuration')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Duration must be between 1 and 100 hours'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
];

const updateBookingValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('researchTopic')
    .optional()
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Research topic must be between 5 and 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Description must be between 20 and 1000 characters'),
  body('preferredDate')
    .optional()
    .isISO8601()
    .toDate()
    .custom((value) => {
      if (value <= new Date()) {
        throw new Error('Preferred date must be in the future');
      }
      return true;
    }),
  body('serviceType')
    .optional()
    .isIn([
      'Research Consultation',
      'Paper Review',
      'Literature Review',
      'Data Analysis',
      'Research Methodology',
      'Writing Assistance',
      'Other'
    ])
    .withMessage('Please select a valid service type'),
  body('status')
    .optional()
    .isIn(['pending', 'confirmed', 'completed', 'cancelled'])
    .withMessage('Please select a valid status'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Please select a valid priority'),
  body('estimatedDuration')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Duration must be between 1 and 100 hours'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters'),
  body('adminNotes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Admin notes cannot exceed 500 characters')
];

const statusUpdateValidation = [
  body('status')
    .isIn(['pending', 'confirmed', 'completed', 'cancelled'])
    .withMessage('Please select a valid status'),
  body('adminNotes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Admin notes cannot exceed 500 characters')
];

// Public routes
router.get('/service-types', getServiceTypes);

// Protected routes
router.post('/', protect, bookingLimiter, bookingValidation, createBooking);
router.get('/my-bookings', protect, apiLimiter, getUserBookings);
router.get('/:id', protect, getBookingById);
router.put('/:id', protect, updateBookingValidation, updateBooking);
router.delete('/:id', protect, deleteBooking);

// Admin only routes
router.get('/', protect, adminOnly, apiLimiter, getAllBookings);
router.put('/:id/status', protect, adminOnly, statusUpdateValidation, updateBookingStatus);

module.exports = router;