
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import apiService from '../services/api';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchProductDetails();
    }
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await apiService.getProductById(id);
      
      if (response.success) {
        setProduct(response.data);
        
        // Set category from the populated data
        if (response.data.category) {
          setCategory(response.data.category);
        }
      } else {
        setError('Product not found');
      }
    } catch (err) {
      setError('Error loading product details');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price, currency = 'USD') => {
    if (price === undefined || price === null || isNaN(price)) {
      return '$0.00';
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(price);
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return 'N/A';
    try {
      const date = new Date(dateValue);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return 'N/A';
    }
  };

  const getCategoryName = () => {
    if (!product?.category) return 'Unknown';
    if (typeof product.category === 'string') return 'Loading...';
    return product.category.displayName || product.category.name || 'Unknown';
  };

  const getStatusDisplay = () => {
    const status = product?.status;
    if (!status) return { text: 'Unknown', class: 'bg-gray-100 text-gray-800' };
    
    const statusMap = {
      'active': { text: 'Active', class: 'bg-green-100 text-green-800' },
      'inactive': { text: 'Inactive', class: 'bg-red-100 text-red-800' },
      'draft': { text: 'Draft', class: 'bg-yellow-100 text-yellow-800' },
      'discontinued': { text: 'Discontinued', class: 'bg-gray-100 text-gray-800' }
    };
    
    return statusMap[status] || { text: status, class: 'bg-gray-100 text-gray-800' };
  };

  const getAttributeDefinition = (attributeName) => {
    if (!category || !category.attributes) return null;
    return category.attributes.find(attr => attr.name === attributeName);
  };

  const renderAttributeValue = (attributeName, value) => {
    const attributeDef = getAttributeDefinition(attributeName);
    
    if (!value || value === '') {
      return <span className="text-gray-500">Not specified</span>;
    }

    switch (attributeDef?.type) {
      case 'boolean':
        return value ? (
          <span className="text-green-600 font-medium">Yes</span>
        ) : (
          <span className="text-red-600 font-medium">No</span>
        );
      
      case 'multiselect':
        if (Array.isArray(value)) {
          return (
            <div className="flex flex-wrap gap-2">
              {value.map((item, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {item}
                </span>
              ))}
            </div>
          );
        }
        break;
      
      case 'date':
        try {
          const date = new Date(value);
          return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          });
        } catch {
          return value;
        }
      
      default:
        return <span className="font-medium">{value}</span>;
    }
    
    return <span className="font-medium">{value}</span>;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-lg">Loading product details...</span>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error || 'Product not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-blue-100">
              Category: {product.category?.displayName || product.category?.name || 'Unknown'}
            </p>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {product.description && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
                  <div className="prose max-w-none text-gray-700">
                    <p>{product.description}</p>
                  </div>
                </div>
              )}

              {product.attributes && Object.keys(product.attributes).length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Specifications</h2>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {Object.entries(product.attributes).map(([key, value]) => {
                        const attributeDef = getAttributeDefinition(key);
                        return (
                          <div key={key} className="flex justify-between items-start">
                            <div>
                              <h3 className="text-sm font-medium text-gray-600 capitalize">
                                {attributeDef?.name || key}
                              </h3>
                              <div className="mt-1">
                                {renderAttributeValue(key, value)}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {product.highlights && product.highlights.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-gray-700">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Information</h3>
                
                <div className="space-y-3">
                  {product.pricing?.salePrice && product.pricing.salePrice < product.pricing.basePrice ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500 line-through">
                          {formatPrice(product.pricing.basePrice, product.pricing.currency)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <Link to={`/product/${product._id}`}>
                          <button
                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                          >  
                            {formatPrice(product.pricing.salePrice, product.pricing.currency)}
                          </button>
                        </Link>
                        <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded">
                          {Math.round(((product.pricing.basePrice - product.pricing.salePrice) / product.pricing.basePrice) * 100)}% OFF
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-gray-900">
                        {formatPrice(product.pricing?.basePrice || 0, product.pricing?.currency || 'USD')}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Information</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Product ID:</span>
                    <span className="text-gray-900 font-mono text-sm">{product._id}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Status:</span>
                    {(() => {
                      const statusDisplay = getStatusDisplay();
                      return (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusDisplay.class}`}>
                          {statusDisplay.text}
                        </span>
                      );
                    })()}
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Added:</span>
                    <span className="text-gray-900">
                      {formatDate(product.createdAt)}
                    </span>
                  </div>
                  
                  {product.updatedAt && product.updatedAt !== product.createdAt && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Updated:</span>
                      <span className="text-gray-900">
                        {formatDate(product.updatedAt)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {product.category && (
                <div className="bg-blue-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">Category</h3>
                  <p className="text-blue-800">
                    {product.category.displayName || product.category.name}
                  </p>
                  {category?.description && (
                    <p className="text-blue-700 text-sm mt-2">
                      {category.description}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
