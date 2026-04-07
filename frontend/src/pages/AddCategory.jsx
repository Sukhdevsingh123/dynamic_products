

import React, { useState } from 'react';
import apiService from '../services/api';

const AddCategory = () => {
  const [formData, setFormData] = useState({
    name: '',
    displayName: '',
    description: '',
    attributes: []
  });
  
  const [currentAttribute, setCurrentAttribute] = useState({
    name: '',
    type: 'text',
    required: false,
    placeholder: '',
    options: [''],
    validation: {
      min: '',
      max: '',
      minLength: '',
      maxLength: '',
      pattern: ''
    }
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAttributeChange = (field, value) => {
    setCurrentAttribute(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleValidationChange = (field, value) => {
    setCurrentAttribute(prev => ({
      ...prev,
      validation: {
        ...prev.validation,
        [field]: value
      }
    }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...currentAttribute.options];
    newOptions[index] = value;
    setCurrentAttribute(prev => ({
      ...prev,
      options: newOptions
    }));
  };

  const addOption = () => {
    setCurrentAttribute(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const removeOption = (index) => {
    const newOptions = currentAttribute.options.filter((_, i) => i !== index);
    setCurrentAttribute(prev => ({
      ...prev,
      options: newOptions
    }));
  };

  const addAttribute = () => {
    if (!currentAttribute.name.trim()) {
      setError('Attribute name is required');
      return;
    }

    const cleanedAttribute = {
      name: currentAttribute.name.trim(),
      type: currentAttribute.type,
      required: currentAttribute.required,
      placeholder: currentAttribute.placeholder.trim(),
      order: formData.attributes.length
    };

    const validation = {};
    Object.entries(currentAttribute.validation).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined) {
        validation[key] = key === 'min' || key === 'max' || key === 'minLength' || key === 'maxLength' 
          ? parseFloat(value) 
          : value;
      }
    });
    
    if (Object.keys(validation).length > 0) {
      cleanedAttribute.validation = validation;
    }

    if (currentAttribute.type === 'select' || currentAttribute.type === 'multiselect') {
      const validOptions = currentAttribute.options.filter(opt => opt.trim() !== '');
      if (validOptions.length === 0) {
        setError('At least one option is required for select/multiselect types');
        return;
      }
      cleanedAttribute.options = validOptions;
    }

    setFormData(prev => ({
      ...prev,
      attributes: [...prev.attributes, cleanedAttribute]
    }));

    setCurrentAttribute({
      name: '',
      type: 'text',
      required: false,
      placeholder: '',
      options: [''],
      validation: {
        min: '',
        max: '',
        minLength: '',
        maxLength: '',
        pattern: ''
      }
    });
    
    setError('');
  };

  const removeAttribute = (index) => {
    setFormData(prev => ({
      ...prev,
      attributes: prev.attributes.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!formData.name.trim() || !formData.displayName.trim()) {
        setError('Name and Display Name are required');
        setLoading(false);
        return;
      }

      await apiService.createCategory(formData);
      setSuccess('Category created successfully!');
      
      // Reset form
      setFormData({
        name: '',
        displayName: '',
        description: '',
        attributes: []
      });
    } catch (err) {
      setError(err.message || 'Failed to create category');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Add New Category</h1>
        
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

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Category Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., mobile, bangles, laptops"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Use lowercase, no spaces (e.g., "mobile-phones")
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Display Name *
              </label>
              <input
                type="text"
                name="displayName"
                value={formData.displayName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Mobile Phones, Bangles"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe this category for users..."
            />
          </div>

          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Dynamic Attributes</h2>
            <p className="text-gray-600 mb-6">
              Define the attributes that products in this category will have. These will be used to generate dynamic forms.
            </p>

            {/* Current Attributes List */}
            {formData.attributes.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Current Attributes</h3>
                <div className="space-y-2">
                  {formData.attributes.map((attr, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div>
                        <span className="font-medium">{attr.name}</span>
                        <span className="text-gray-500 ml-2">({attr.type})</span>
                        {attr.required && <span className="text-red-500 ml-2">*</span>}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAttribute(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Attribute</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Attribute Name *
                  </label>
                  <input
                    type="text"
                    value={currentAttribute.name}
                    onChange={(e) => handleAttributeChange('name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., RAM, Color, Size"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Attribute Type *
                  </label>
                  <select
                    value={currentAttribute.type}
                    onChange={(e) => handleAttributeChange('type', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="text">Text</option>
                    <option value="number">Number</option>
                    <option value="select">Select (Dropdown)</option>
                    <option value="multiselect">Multi Select</option>
                    <option value="boolean">Yes/No</option>
                    <option value="date">Date</option>
                    <option value="textarea">Text Area</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Placeholder
                  </label>
                  <input
                    type="text"
                    value={currentAttribute.placeholder}
                    onChange={(e) => handleAttributeChange('placeholder', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Enter RAM size"
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="required"
                    checked={currentAttribute.required}
                    onChange={(e) => handleAttributeChange('required', e.target.checked)}
                    className="mr-2"
                  />
                  <label htmlFor="required" className="text-sm font-medium text-gray-700">
                    Required Field
                  </label>
                </div>
              </div>

              {/* Options for Select/Multiselect */}
              {(currentAttribute.type === 'select' || currentAttribute.type === 'multiselect') && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Options *
                  </label>
                  {currentAttribute.options.map((option, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => handleOptionChange(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={`Option ${index + 1}`}
                      />
                      {currentAttribute.options.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeOption(index)}
                          className="px-3 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addOption}
                    className="px-4 py-2 text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50"
                  >
                    Add Option
                  </button>
                </div>
              )}

              {/* Validation Rules */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Validation Rules (Optional)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {currentAttribute.type === 'number' && (
                    <>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Min Value</label>
                        <input
                          type="number"
                          value={currentAttribute.validation.min}
                          onChange={(e) => handleValidationChange('min', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Max Value</label>
                        <input
                          type="number"
                          value={currentAttribute.validation.max}
                          onChange={(e) => handleValidationChange('max', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          placeholder="100"
                        />
                      </div>
                    </>
                  )}
                  {(currentAttribute.type === 'text' || currentAttribute.type === 'textarea') && (
                    <>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Min Length</label>
                        <input
                          type="number"
                          value={currentAttribute.validation.minLength}
                          onChange={(e) => handleValidationChange('minLength', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          placeholder="1"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Max Length</label>
                        <input
                          type="number"
                          value={currentAttribute.validation.maxLength}
                          onChange={(e) => handleValidationChange('maxLength', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          placeholder="100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Pattern (Regex)</label>
                        <input
                          type="text"
                          value={currentAttribute.validation.pattern}
                          onChange={(e) => handleValidationChange('pattern', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          placeholder="[A-Za-z]+"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={addAttribute}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Add Attribute
              </button>
            </div>
          </div>

          <div className="border-t pt-6">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategory;
