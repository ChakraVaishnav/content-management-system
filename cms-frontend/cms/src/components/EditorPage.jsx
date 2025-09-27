import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axiosConfig';
import './EditorPage.css';

const EditorPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingPage, setIsLoadingPage] = useState(isEditing);

  useEffect(() => {
    if (id) {
      fetchPage(id);
    }
  }, [id]);

  const fetchPage = async () => {
    try {
      setIsLoadingPage(true);
      const response = await api.get(`/pages/${id}`);
      const page = response.data;
      setFormData({
        title: page.title || '',
        content: page.content || ''
      });
    } catch (error) {
      console.error('Error fetching page:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      } else if (error.response?.status === 404) {
        navigate('/dashboard');
      } else {
        alert('Failed to load page. Please try again.');
        navigate('/dashboard');
      }
    } finally {
      setIsLoadingPage(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Content is required';
    } else if (formData.content.length < 10) {
      newErrors.content = 'Content must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      if (isEditing) {
        // Update existing page
        await api.put(`/pages/${id}`, {
          title: formData.title.trim(),
          content: formData.content.trim()
        });
      } else {
        // Create new page
        await api.post('/pages', {
          title: formData.title.trim(),
          content: formData.content.trim()
        });
      }
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error('Error saving page:', error);
      
      if (error.response?.status === 401) {
        navigate('/login');
      } else if (error.response?.data?.message) {
        setErrors({ general: error.response.data.message });
      } else if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else {
        setErrors({ general: 'An error occurred. Please try again.' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  if (isLoadingPage) {
    return (
      <div className="editor-page">
        <div className="editor-header">
          <div className="container">
            <div className="header-content">
              <h1>Loading...</h1>
            </div>
          </div>
        </div>
        <div className="editor-content">
          <div className="container">
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading page...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="editor-page">
      <div className="editor-header">
        <div className="container">
          <div className="header-content">
            <h1>{isEditing ? 'Edit Page' : 'Create New Page'}</h1>
            <div className="header-actions">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={handleCancel}
                disabled={isLoading}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="editor-content">
        <div className="container">
          <div className="editor-card">
            {errors.general && (
              <div className="alert alert-error">
                {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} className="editor-form">
              <div className="form-group">
                <label htmlFor="title" className="form-label">
                  Page Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className={`form-input ${errors.title ? 'error' : ''}`}
                  placeholder="Enter page title"
                  disabled={isLoading}
                />
                {errors.title && (
                  <div className="form-error">{errors.title}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="content" className="form-label">
                  Page Content
                </label>
                <textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  className={`form-textarea ${errors.content ? 'error' : ''}`}
                  placeholder="Write your page content here..."
                  rows="15"
                  disabled={isLoading}
                />
                {errors.content && (
                  <div className="form-error">{errors.content}</div>
                )}
                <div className="form-help">
                  {formData.content.length} characters
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="spinner"></div>
                      {isEditing ? 'Updating...' : 'Creating...'}
                    </>
                  ) : (
                    isEditing ? 'Update Page' : 'Create Page'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorPage;
