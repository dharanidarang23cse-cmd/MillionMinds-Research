import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Import pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
// import Papers from './pages/Papers';
// import PaperDetails from './pages/PaperDetails';
// import Book from './pages/Book';
// import Profile from './pages/Profile';
// import AdminDashboard from './pages/AdminDashboard';

// Placeholder components for pages not yet created
const Papers = () => <div className="min-h-screen flex items-center justify-center"><h2 className="text-2xl">Papers Page - Coming Soon</h2></div>;
const PaperDetails = () => <div className="min-h-screen flex items-center justify-center"><h2 className="text-2xl">Paper Details Page - Coming Soon</h2></div>;
const Book = () => <div className="min-h-screen flex items-center justify-center"><h2 className="text-2xl">Book Service Page - Coming Soon</h2></div>;
const Profile = () => <div className="min-h-screen flex items-center justify-center"><h2 className="text-2xl">Profile Page - Coming Soon</h2></div>;
const AdminDashboard = () => <div className="min-h-screen flex items-center justify-center"><h2 className="text-2xl">Admin Dashboard - Coming Soon</h2></div>;
const NotFound = () => <div className="min-h-screen flex items-center justify-center"><h2 className="text-2xl">404 - Page Not Found</h2></div>;

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App flex flex-col min-h-screen">
          <Navbar />
          
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/papers" element={<Papers />} />
              <Route path="/papers/:id" element={<PaperDetails />} />
              
              {/* Protected Routes */}
              <Route 
                path="/book" 
                element={
                  <ProtectedRoute>
                    <Book />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } 
              />
              
              {/* Admin Routes */}
              <Route 
                path="/admin/*" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              
              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;