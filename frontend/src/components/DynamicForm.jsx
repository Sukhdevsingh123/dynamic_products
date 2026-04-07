
import React, { useState, useEffect } from 'react';

const DynamicForm = ({ categoryId, onFormSubmit, initialData = {} }) => {
  console.log('DynamicForm received categoryId:', categoryId); // Debug log
  const [categoryAttributes, setCategoryAttributes] = useState([]);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (categoryId) {
      fetchCategoryAttributes();
    }
  }, [categoryId]);

  const fetchCategoryAttributes = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5001/api/categories/${categoryId}/attributes`);
      const data = await response.json();
      
      if (data.success && Array.isArray(data.data)) {
        setCategoryAttributes(data.data);
        
        const initialFormData = {};
        data.data.forEach(attr => {
          initialFormData[attr.name] = initialData[attr.name] || 
            (attr.type === 'boolean' ? false : '');
        });
        setFormData(initialFormData);
      } else {
        setError('Failed to load category attributes');
      }
    } catch (err) {
      setError('Error loading category attributes');
    } finally {
      setLoading(false);
    }
  };

  const handleFieldChange = (fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
    
    if (validationErrors[fieldName]) {
      setValidationErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  const validateField = (attribute, value) => {
    const errors = [];

    if (attribute.required && (!value || value === '')) {
      errors.push(`${attribute.name} is required`);
      return errors;
    }

    if (!value || value === '') {
      return errors;
    }

    switch (attribute.type) {
      case 'number':
        const numValue = parseFloat(value);
        if (isNaN(numValue)) {
          errors.push(`${attribute.name} must be a number`);
        } else {
          if (attribute.validation?.min !== undefined && numValue < attribute.validation.min) {
            errors.push(`${attribute.name} must be at least ${attribute.validation.min}`);
          }
          if (attribute.validation?.max !== undefined && numValue > attribute.validation.max) {
            errors.push(`${attribute.name} must be at most ${attribute.validation.max}`);
          }
        }
        break;

      case 'text':
      case 'textarea':
        const stringValue = String(value);
        if (attribute.validation?.minLength !== undefined && stringValue.length < attribute.validation.minLength) {
          errors.push(`${attribute.name} must be at least ${attribute.validation.minLength} characters`);
        }
        if (attribute.validation?.maxLength !== undefined && stringValue.length > attribute.validation.maxLength) {
          errors.push(`${attribute.name} must be at most ${attribute.validation.maxLength} characters`);
        }
        if (attribute.validation?.pattern) {
          const regex = new RegExp(attribute.validation.pattern);
          if (!regex.test(stringValue)) {
            errors.push(`${attribute.name} format is invalid`);
          }
        }
        break;

      case 'select':
        if (attribute.options && !attribute.options.includes(value)) {
          errors.push(`${attribute.name} must be one of the predefined options`);
        }
        break;

      case 'multiselect':
        if (Array.isArray(value) && attribute.options) {
          const invalidOptions = value.filter(opt => !attribute.options.includes(opt));
          if (invalidOptions.length > 0) {
            errors.push(`Invalid options selected for ${attribute.name}`);
          }
        }
        break;
    }

    return errors;
  };

  const validateForm = () => {
    const errors = {};
    
    categoryAttributes.forEach(attribute => {
      const fieldErrors = validateField(attribute, formData[attribute.name]);
      if (fieldErrors.length > 0) {
        errors[attribute.name] = fieldErrors[0]; 
      }
    });

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onFormSubmit(formData);
    }
  };

  const renderFormField = (attribute) => {
    const fieldName = attribute.name;
    const value = formData[fieldName] || '';
    const error = validationErrors[fieldName];

    const baseClasses = "w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
    const errorClasses = error ? "border-red-500" : "border-gray-300";

    switch (attribute.type) {
      case 'text':
        return (
          <div key={fieldName} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {fieldName}
              {attribute.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="text"
              value={value}
              onChange={(e) => handleFieldChange(fieldName, e.target.value)}
              placeholder={attribute.placeholder}
              className={`${baseClasses} ${errorClasses}`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      case 'number':
        return (
          <div key={fieldName} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {fieldName}
              {attribute.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => handleFieldChange(fieldName, e.target.value)}
              placeholder={attribute.placeholder}
              className={`${baseClasses} ${errorClasses}`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      case 'textarea':
        return (
          <div key={fieldName} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {fieldName}
              {attribute.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <textarea
              value={value}
              onChange={(e) => handleFieldChange(fieldName, e.target.value)}
              placeholder={attribute.placeholder}
              rows={4}
              className={`${baseClasses} ${errorClasses}`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      case 'select':
        return (
          <div key={fieldName} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {fieldName}
              {attribute.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <select
              value={value}
              onChange={(e) => handleFieldChange(fieldName, e.target.value)}
              className={`${baseClasses} ${errorClasses}`}
            >
              <option value="">Select {fieldName}</option>
              {attribute.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      case 'multiselect':
        return (
          <div key={fieldName} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {fieldName}
              {attribute.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="space-y-2">
              {attribute.options?.map((option) => (
                <label key={option} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={Array.isArray(value) && value.includes(option)}
                    onChange={(e) => {
                      const currentValue = Array.isArray(value) ? value : [];
                      if (e.target.checked) {
                        handleFieldChange(fieldName, [...currentValue, option]);
                      } else {
                        handleFieldChange(fieldName, currentValue.filter(item => item !== option));
                      }
                    }}
                    className="mr-2"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      case 'boolean':
        return (
          <div key={fieldName} className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={value || false}
                onChange={(e) => handleFieldChange(fieldName, e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm font-medium text-gray-700">
                {fieldName}
                {attribute.required && <span className="text-red-500 ml-1">*</span>}
              </span>
            </label>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      case 'date':
        return (
          <div key={fieldName} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {fieldName}
              {attribute.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="date"
              value={value}
              onChange={(e) => handleFieldChange(fieldName, e.target.value)}
              className={`${baseClasses} ${errorClasses}`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Loading form...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  if (categoryAttributes.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded">
        No attributes defined for this category.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-white p-6 rounded-lg border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Attributes</h3>
        
        {categoryAttributes.map((attribute) => renderFormField(attribute))}
        
        <div className="mt-6 pt-6 border-t">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Submit Product
          </button>
        </div>
      </div>
    </form>
  );
};

export default DynamicForm;
