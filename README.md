# ResearchPaperHub - MERN Stack Application

A full-stack web application for managing research papers and booking research assistance services. Built with MongoDB, Express.js, React, and Node.js.

## 🚀 Features

### For Users
- **User Authentication**: Secure registration and login with JWT tokens
- **Research Paper Repository**: Browse and search through research papers by category, year, and keywords
- **Paper Details**: View detailed information about papers including abstracts, authors, and download links
- **Service Booking**: Book research assistance services with customizable options
- **User Dashboard**: Manage profile and view booking history
- **Responsive Design**: Optimized for desktop and mobile devices

### For Admins
- **Admin Dashboard**: Complete management interface for papers, bookings, and users
- **Paper Management**: Add, edit, and delete research papers
- **Booking Management**: View and update booking statuses
- **User Management**: Monitor user accounts and activities
- **Analytics**: View statistics and insights

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing
- **express-rate-limit** - Rate limiting

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Heroicons** - SVG icons
- **Headless UI** - Accessible UI components

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd researchpaperhub
```

### 2. Backend Setup

#### Navigate to backend directory
```bash
cd backend
```

#### Install dependencies
```bash
npm install
```

#### Create environment file
Create a `.env` file in the backend directory with the following variables:

```env
# Environment
NODE_ENV=development
PORT=5000

# MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/researchpaperhub
# For MongoDB Atlas: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/researchpaperhub

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_replace_in_production
JWT_EXPIRES_IN=7d

# Admin credentials for initial setup
ADMIN_EMAIL=admin@researchpaperhub.com
ADMIN_PASSWORD=admin123
```

**Important**: Replace `JWT_SECRET` with a strong, random string in production!

#### Start MongoDB (if running locally)
```bash
# On macOS (using Homebrew)
brew services start mongodb/brew/mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
net start MongoDB
```

#### Start the backend server
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

#### Navigate to frontend directory (in a new terminal)
```bash
cd frontend
```

#### Install dependencies
```bash
npm install
```

#### Create environment file (optional)
Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

#### Start the frontend development server
```bash
npm start
```

The frontend application will run on `http://localhost:3000`

## 🔧 Configuration

### Database Configuration

#### Local MongoDB
- Default connection: `mongodb://localhost:27017/researchpaperhub`
- Make sure MongoDB service is running

#### MongoDB Atlas (Cloud)
1. Create a MongoDB Atlas account at https://www.mongodb.com/atlas
2. Create a new cluster
3. Create a database user
4. Get your connection string
5. Update `MONGODB_URI` in your `.env` file

### Admin Account Setup

The application creates an admin account automatically with the credentials specified in the `.env` file:
- Email: `admin@researchpaperhub.com`
- Password: `admin123`

**Change these credentials after first login!**

## 📁 Project Structure

```
researchpaperhub/
├── backend/
│   ├── config/
│   │   └── database.js          # Database connection configuration
│   ├── controllers/
│   │   ├── userController.js    # User authentication & management
│   │   ├── paperController.js   # Research paper operations
│   │   └── bookingController.js # Booking management
│   ├── middleware/
│   │   ├── authMiddleware.js    # JWT authentication
│   │   ├── errorMiddleware.js   # Error handling
│   │   └── rateLimitMiddleware.js # Rate limiting
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Paper.js             # Research paper schema
│   │   └── Booking.js           # Booking schema
│   ├── routes/
│   │   ├── userRoutes.js        # User-related endpoints
│   │   ├── paperRoutes.js       # Paper-related endpoints
│   │   └── bookingRoutes.js     # Booking-related endpoints
│   ├── .env.example             # Environment variables template
│   ├── package.json             # Backend dependencies
│   └── server.js                # Main server file
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation component
│   │   │   ├── Footer.js        # Footer component
│   │   │   ├── LoadingSpinner.js # Loading indicator
│   │   │   └── ProtectedRoute.js # Route protection
│   │   ├── context/
│   │   │   └── AuthContext.js   # Authentication state management
│   │   ├── pages/
│   │   │   ├── Home.js          # Landing page
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Register.js      # Registration page
│   │   │   ├── Papers.js        # Papers listing
│   │   │   ├── PaperDetails.js  # Paper details view
│   │   │   ├── Book.js          # Booking form
│   │   │   ├── Profile.js       # User profile
│   │   │   └── AdminDashboard.js # Admin panel
│   │   ├── utils/
│   │   │   ├── api.js           # API client configuration
│   │   │   └── helpers.js       # Utility functions
│   │   ├── App.js               # Main app component
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   ├── package.json             # Frontend dependencies
│   ├── tailwind.config.js       # TailwindCSS configuration
│   └── postcss.config.js        # PostCSS configuration
├── .github/
│   └── copilot-instructions.md  # GitHub Copilot instructions
└── README.md                    # This file
```

## 📚 API Endpoints

### Authentication Routes
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)

### Paper Routes
- `GET /api/papers` - Get all papers (with pagination and filters)
- `GET /api/papers/:id` - Get paper by ID
- `GET /api/papers/categories` - Get available categories
- `POST /api/papers/:id/download` - Increment download count
- `POST /api/papers` - Create paper (admin only)
- `PUT /api/papers/:id` - Update paper (admin only)
- `DELETE /api/papers/:id` - Delete paper (admin only)

### Booking Routes
- `GET /api/bookings/service-types` - Get available service types
- `POST /api/bookings` - Create new booking (protected)
- `GET /api/bookings/my-bookings` - Get user's bookings (protected)
- `GET /api/bookings/:id` - Get booking by ID (protected)
- `PUT /api/bookings/:id` - Update booking (protected)
- `DELETE /api/bookings/:id` - Delete booking (protected)
- `GET /api/bookings` - Get all bookings (admin only)
- `PUT /api/bookings/:id/status` - Update booking status (admin only)

### Admin Routes
- `GET /api/users` - Get all users (admin only)

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: express-validator for request validation
- **Rate Limiting**: Protection against brute force attacks
- **CORS Configuration**: Controlled cross-origin requests
- **Security Headers**: XSS protection, content type options
- **Protected Routes**: Frontend and backend route protection

## 🎨 Styling & UI

- **TailwindCSS**: Utility-first CSS framework
- **Responsive Design**: Mobile-first approach
- **Custom Components**: Reusable UI components
- **Loading States**: User feedback during async operations
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time form validation

## 🚀 Deployment

### Backend Deployment (Heroku Example)

1. Install Heroku CLI
2. Create a new Heroku app
3. Set environment variables
4. Deploy:

```bash
git add .
git commit -m "Deploy backend"
git push heroku main
```

### Frontend Deployment (Netlify Example)

1. Build the project:
```bash
npm run build
```

2. Deploy the `build` folder to Netlify

### Environment Variables for Production

Make sure to set these environment variables in production:

#### Backend
- `NODE_ENV=production`
- `MONGODB_URI=<your-production-mongodb-uri>`
- `JWT_SECRET=<strong-random-secret>`
- `JWT_EXPIRES_IN=7d`

#### Frontend
- `REACT_APP_API_URL=<your-backend-api-url>`

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -m 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Support

For support or questions:
- Create an issue in the repository
- Contact: [your-email@example.com]

## 🔄 Updates & Changelog

### Version 1.0.0 (Current)
- Initial release with core functionality
- User authentication and authorization
- Research paper management
- Booking system
- Admin dashboard
- Responsive design

## 🎯 Future Enhancements

- [ ] Email notifications for bookings
- [ ] Advanced search with filters
- [ ] File upload for paper submissions
- [ ] Real-time chat support
- [ ] Payment integration
- [ ] Mobile app (React Native)
- [ ] API documentation with Swagger
- [ ] Unit and integration tests
- [ ] Performance monitoring
- [ ] Docker containerization

---

**Happy Coding! 🚀**