import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { papersAPI } from '../utils/api';
import { formatDate, truncateText, parseErrorMessage } from '../utils/helpers';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const [featuredPapers, setFeaturedPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchFeaturedPapers = async () => {
      try {
        setLoading(true);
        const response = await papersAPI.getAll({ limit: 6, sort: 'views' });
        setFeaturedPapers(response.data.data.papers);
      } catch (err) {
        setError(parseErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedPapers();
  }, []);

  const features = [
    {
      title: 'Research Paper Repository',
      description: 'Access a comprehensive collection of research papers across various categories including Computer Science, AI, and more.',
      icon: '📚'
    },
    {
      title: 'Expert Consultation',
      description: 'Book one-on-one consultation sessions with experienced researchers for your projects.',
      icon: '👨‍🎓'
    },
    {
      title: 'Literature Review',
      description: 'Get professional help with literature reviews and research methodology guidance.',
      icon: '🔍'
    },
    {
      title: 'Data Analysis Support',
      description: 'Receive assistance with data analysis, statistical methods, and research tools.',
      icon: '📊'
    }
  ];

  const services = [
    'Research Consultation',
    'Paper Review & Feedback',
    'Literature Review Assistance',
    'Data Analysis Support',
    'Research Methodology Guidance',
    'Academic Writing Help'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              ResearchPaperHub
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Your Gateway to Academic Excellence
            </p>
            <p className="text-lg mb-10 text-primary-200 max-w-3xl mx-auto">
              Discover cutting-edge research papers and book professional research 
              assistance services. Whether you're a student, researcher, or academic, 
              we're here to support your journey.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/papers"
                className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-3 rounded-lg font-semibold text-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
              >
                Browse Papers
              </Link>
              
              {isAuthenticated ? (
                <Link
                  to="/book"
                  className="bg-primary-500 hover:bg-primary-400 text-white px-8 py-3 rounded-lg font-semibold text-lg border-2 border-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
                >
                  Book Service
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="bg-primary-500 hover:bg-primary-400 text-white px-8 py-3 rounded-lg font-semibold text-lg border-2 border-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive research support and resources to accelerate your academic success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Papers Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Research Papers
            </h2>
            <p className="text-lg text-gray-600">
              Discover the latest and most popular research papers in our collection
            </p>
          </div>

          {loading ? (
            <LoadingSpinner size="large" message="Loading featured papers..." />
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-600 mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="text-primary-600 hover:text-primary-800 font-medium"
              >
                Try again
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPapers.map((paper) => (
                <div key={paper._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {paper.category}
                      </span>
                      <span className="text-sm text-gray-500">{paper.year}</span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {paper.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4">
                      {truncateText(paper.abstract, 120)}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-gray-500">
                        <span>{paper.viewsCount} views</span>
                        <span className="mx-1">•</span>
                        <span>{formatDate(paper.createdAt)}</span>
                      </div>
                      
                      <Link
                        to={`/papers/${paper._id}`}
                        className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/papers"
              className="btn-primary inline-block"
            >
              View All Papers
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Professional Research Services
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Get personalized support from experienced researchers and academics. 
                Our experts are here to help you at every step of your research journey.
              </p>
              
              <ul className="space-y-3 mb-8">
                {services.map((service, index) => (
                  <li key={index} className="flex items-center">
                    <svg className="w-5 h-5 text-primary-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
              
              {isAuthenticated ? (
                <Link
                  to="/book"
                  className="btn-primary"
                >
                  Book a Service
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="btn-primary"
                >
                  Register to Book
                </Link>
              )}
            </div>
            
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Why Choose Our Services?
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-600 font-semibold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Expert Guidance</h4>
                    <p className="text-sm text-gray-600">Get advice from experienced researchers with proven track records</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-600 font-semibold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Personalized Support</h4>
                    <p className="text-sm text-gray-600">Tailored assistance based on your specific research needs</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-600 font-semibold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Flexible Scheduling</h4>
                    <p className="text-sm text-gray-600">Book sessions at times that work best for you</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Advance Your Research?
          </h2>
          <p className="text-lg mb-8 text-gray-300">
            Join thousands of researchers who have accelerated their academic success with ResearchPaperHub
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isAuthenticated && (
              <Link
                to="/register"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                Create Account
              </Link>
            )}
            
            <Link
              to="/papers"
              className="bg-transparent hover:bg-white hover:text-gray-900 text-white px-8 py-3 rounded-lg font-semibold text-lg border-2 border-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              Explore Papers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;