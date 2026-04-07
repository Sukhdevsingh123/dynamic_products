
import React, { useState, useEffect } from 'react';
import DynamicForm from '../components/DynamicForm';
import apiService from '../services/api';

const AddProduct = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [basicInfo, setBasicInfo] = useState({
    name: '',
    description: '',
    highlights: [''],
    status: 'draft',
    pricing: {
      basePrice: '',
      salePrice: '',
      currency: 'USD'
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');


  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await apiService.getCategories();
      if (response.success) {
        setCategories(response.data);
      }
    } catch (err) {
      setError('Failed to load categories');
    }
  };

  // Handle basic info changes
  const handleBasicInfoChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setBasicInfo(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else if (field === 'highlights') {
      setBasicInfo(prev => ({
        ...prev,
        highlights: value
      }));
    } else {
      setBasicInfo(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleHighlightChange = (index, value) => {
    const newHighlights = [...basicInfo.highlights];
    newHighlights[index] = value;
    setBasicInfo(prev => ({
      ...prev,
      highlights: newHighlights
    }));
  };

  const addHighlight = () => {
    setBasicInfo(prev => ({
      ...prev,
      highlights: [...prev.highlights, '']
    }));
  };

  const removeHighlight = (index) => {
    const newHighlights = basicInfo.highlights.filter((_, i) => i !== index);
    setBasicInfo(prev => ({
      ...prev,
      highlights: newHighlights
    }));
  };

  const handleDynamicFormSubmit = async (attributes) => {
    console.log('Dynamic form submitted:', attributes); // Debug log
    if (!selectedCategory) {
      setError('Please select a category');
      return;
    }

    if (!basicInfo.name.trim()) {
      setError('Product name is required');
      return;
    }

    if (!basicInfo.pricing.basePrice || parseFloat(basicInfo.pricing.basePrice) <= 0) {
      setError('Base price must be greater than 0');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const productData = {
        name: basicInfo.name.trim(),
        category: selectedCategory,
        attributes,
        description: basicInfo.description.trim(),
        highlights: basicInfo.highlights.filter(h => h.trim() !== ''),
        status: basicInfo.status,
        pricing: {
          basePrice: parseFloat(basicInfo.pricing.basePrice),
          ...(basicInfo.pricing.salePrice && { salePrice: parseFloat(basicInfo.pricing.salePrice) }),
          currency: basicInfo.pricing.currency
        }
      };

      await apiService.createProduct(productData);
      setSuccess('Product created successfully!');
      
      setBasicInfo({
        name: '',
        description: '',
        highlights: [''],
        status: 'draft',
        pricing: {
          basePrice: '',
          salePrice: '',
          currency: 'USD'
        }
      });
      setSelectedCategory('');
    } catch (err) {
      setError(err.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Add New Product</h1>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}
        
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6">
            {success}
          </div>
        )}

        <div className="space-y-8">
          <div className="border-b pb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Name *
                </label>
                <input
                  type="text"
                  value={basicInfo.name}
                  onChange={(e) => handleBasicInfoChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., iPhone 15 Pro, Gold Bangle"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.displayName || category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={basicInfo.status}
                  onChange={(e) => handleBasicInfoChange('status', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="discontinued">Discontinued</option>
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={basicInfo.description}
                onChange={(e) => handleBasicInfoChange('description', e.target.value)}
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe the product features, benefits, and details..."
              />
            </div>
          </div>

          <div className="border-b pb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Product Highlights</h2>
            <p className="text-gray-600 mb-4">
              Add key features or selling points (up to 5 highlights)
            </p>
            
            <div className="space-y-3">
              {basicInfo.highlights.map((highlight, index) => (
                <div key={index} className="flex gap-3">
                  <input
                    type="text"
                    value={highlight}
                    onChange={(e) => handleHighlightChange(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={`Highlight ${index + 1} (e.g., "5G Support", "Water Resistant")`}
                  />
                  {basicInfo.highlights.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeHighlight(index)}
                      className="px-3 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              
              {basicInfo.highlights.length < 5 && (
                <button
                  type="button"
                  onClick={addHighlight}
                  className="px-4 py-2 text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50"
                >
                  Add Highlight
                </button>
              )}
            </div>
          </div>

          <div className="border-b pb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Pricing</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Base Price *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">$</span>
                  <input
                    type="number"
                    value={basicInfo.pricing.basePrice}
                    onChange={(e) => handleBasicInfoChange('pricing.basePrice', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sale Price (Optional)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">$</span>
                  <input
                    type="number"
                    value={basicInfo.pricing.salePrice}
                    onChange={(e) => handleBasicInfoChange('pricing.salePrice', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <select
                  value={basicInfo.pricing.currency}
                  onChange={(e) => handleBasicInfoChange('pricing.currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="JPY">JPY</option>
                </select>
              </div>
            </div>
          </div>

          {selectedCategory && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Product Attributes</h2>
              <DynamicForm 
                categoryId={selectedCategory} 
                onFormSubmit={handleDynamicFormSubmit}
              />
            </div>
          )}

          {!selectedCategory && (
            <div className="bg-gray-50 border border-gray-200 text-gray-700 px-4 py-3 rounded">
              Please select a category to see the dynamic attributes form
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
