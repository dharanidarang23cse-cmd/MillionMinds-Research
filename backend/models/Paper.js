const mongoose = require('mongoose');

const paperSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  abstract: {
    type: String,
    required: [true, 'Abstract is required'],
    maxlength: [2000, 'Abstract cannot exceed 2000 characters']
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: [1900, 'Year must be after 1900'],
    max: [new Date().getFullYear() + 5, 'Year cannot be more than 5 years in the future']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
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
    ]
  },
  pdfUrl: {
    type: String,
    required: [true, 'PDF URL is required'],
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+\.(pdf)$/i.test(v);
      },
      message: 'Please provide a valid PDF URL'
    }
  },
  authors: [{
    type: String,
    trim: true
  }],
  keywords: [{
    type: String,
    trim: true
  }],
  isPublished: {
    type: Boolean,
    default: true
  },
  viewsCount: {
    type: Number,
    default: 0
  },
  downloadCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for search functionality
paperSchema.index({ 
  title: 'text', 
  abstract: 'text', 
  keywords: 'text',
  category: 'text'
});

module.exports = mongoose.model('Paper', paperSchema);