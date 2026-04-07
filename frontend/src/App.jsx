

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navigation from './components/Navigation';
import ProtectedRoute from './components/ProtectedRoute';
import SearchPage from './pages/SearchPage';
import AddProduct from './pages/AddProduct';
import AddCategory from './pages/AddCategory';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<SearchPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route 
                path="/add-product" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AddProduct />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/add-category" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AddCategory />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
          
          {/* Footer */}
          <footer className="bg-gray-800 text-white py-8 mt-12">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <h3 className="text-lg font-semibold mb-2">Dynamic Product System</h3>
              <p className="text-gray-400 mb-4">
                A scalable MERN application with dynamic product attributes and search
              </p>
              <div className="text-sm text-gray-500">
                Built with React, Node.js, MongoDB, and Tailwind CSS
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
