const { validationResult } = require('express-validator');
const Paper = require('../models/Paper');

// @desc    Get all papers
// @route   GET /api/papers
// @access  Public
const getAllPapers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    // Build query
    let query = { isPublished: true };
    
    // Search functionality
    if (req.query.search) {
      query.$text = { $search: req.query.search };
    }
    
    // Category filter
    if (req.query.category) {
      query.category = req.query.category;
    }
    
    // Year filter
    if (req.query.year) {
      query.year = parseInt(req.query.year);
    }

    // Sort options
    let sortBy = { createdAt: -1 }; // Default: newest first
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'year-desc':
          sortBy = { year: -1 };
          break;
        case 'year-asc':
          sortBy = { year: 1 };
          break;
        case 'title':
          sortBy = { title: 1 };
          break;
        case 'views':
          sortBy = { viewsCount: -1 };
          break;
        default:
          sortBy = { createdAt: -1 };
      }
    }

    const papers = await Paper.find(query)
      .sort(sortBy)
      .skip(skip)
      .limit(limit);

    const total = await Paper.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        papers,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalPapers: total,
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error getting papers',
      error: error.message
    });
  }
};

// @desc    Get single paper by ID
// @route   GET /api/papers/:id
// @access  Public
const getPaperById = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id);
    
    if (!paper) {
      return res.status(404).json({
        success: false,
        message: 'Paper not found'
      });
    }

    // Increment view count
    paper.viewsCount += 1;
    await paper.save();

    res.status(200).json({
      success: true,
      data: { paper }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error getting paper',
      error: error.message
    });
  }
};

// @desc    Create new paper
// @route   POST /api/papers
// @access  Private/Admin
const createPaper = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const paper = await Paper.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Paper created successfully',
      data: { paper }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error creating paper',
      error: error.message
    });
  }
};

// @desc    Update paper
// @route   PUT /api/papers/:id
// @access  Private/Admin
const updatePaper = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const paper = await Paper.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!paper) {
      return res.status(404).json({
        success: false,
        message: 'Paper not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Paper updated successfully',
      data: { paper }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error updating paper',
      error: error.message
    });
  }
};

// @desc    Delete paper
// @route   DELETE /api/papers/:id
// @access  Private/Admin
const deletePaper = async (req, res) => {
  try {
    const paper = await Paper.findByIdAndDelete(req.params.id);

    if (!paper) {
      return res.status(404).json({
        success: false,
        message: 'Paper not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Paper deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error deleting paper',
      error: error.message
    });
  }
};

// @desc    Get paper categories
// @route   GET /api/papers/categories
// @access  Public
const getPaperCategories = async (req, res) => {
  try {
    const categories = [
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
    ];

    res.status(200).json({
      success: true,
      data: { categories }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error getting categories',
      error: error.message
    });
  }
};

// @desc    Increment download count
// @route   POST /api/papers/:id/download
// @access  Public
const incrementDownloadCount = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id);
    
    if (!paper) {
      return res.status(404).json({
        success: false,
        message: 'Paper not found'
      });
    }

    paper.downloadCount += 1;
    await paper.save();

    res.status(200).json({
      success: true,
      message: 'Download count updated',
      data: { downloadCount: paper.downloadCount }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error updating download count',
      error: error.message
    });
  }
};

module.exports = {
  getAllPapers,
  getPaperById,
  createPaper,
  updatePaper,
  deletePaper,
  getPaperCategories,
  incrementDownloadCount
};