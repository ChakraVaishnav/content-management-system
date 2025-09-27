import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [pages, setPages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState({});

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/pages');
      setPages(response.data);
      setError('');
    } catch (error) {
      console.error('Error fetching pages:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      } else {
        setError('Failed to load pages. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleTogglePublish = async (pageId, currentStatus) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published';
    
    setActionLoading(prev => ({ ...prev, [pageId]: true }));
    
    try {
      await api.patch(`/pages/${pageId}/status`, { status: newStatus });
      
      // Update the local state
      setPages(prev => prev.map(page => 
        page.id === pageId 
          ? { ...page, status: newStatus }
          : page
      ));
    } catch (error) {
      console.error('Error toggling publish status:', error);
      alert('Failed to update page status. Please try again.');
    } finally {
      setActionLoading(prev => ({ ...prev, [pageId]: false }));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <div className="container">
            <div className="header-content">
              <h1>Dashboard</h1>
              <div className="header-actions">
                <button className="btn btn-secondary" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="dashboard-content">
          <div className="container">
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading pages...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <h1>Dashboard</h1>
            <div className="header-actions">
              <Link to="/editor" className="btn btn-primary">
                Create New Page
              </Link>
              <button className="btn btn-secondary" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="container">
          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <div className="pages-section">
            <div className="section-header">
              <h2>Your Pages</h2>
              <p>{pages.length} {pages.length === 1 ? 'page' : 'pages'} total</p>
            </div>

            {pages.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14,2 14,8 20,8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10,9 9,9 8,9"/>
                  </svg>
                </div>
                <h3>No pages yet</h3>
                <p>Create your first page to get started</p>
                <Link to="/editor" className="btn btn-primary">
                  Create Your First Page
                </Link>
              </div>
            ) : (
              <div className="pages-grid">
                {pages.map((page) => (
                  <div key={page.id} className="page-card">
                    <div className="page-header">
                      <h3 className="page-title">{page.title}</h3>
                      <div className={`page-status ${page.status}`}>
                        {page.status === 'published' ? 'Published' : 'Draft'}
                      </div>
                    </div>
                    
                    <div className="page-content">
                      <p className="page-preview">
                        {page.content ? 
                          (page.content.length > 150 ? 
                            `${page.content.substring(0, 150)}...` : 
                            page.content
                          ) : 
                          'No content'
                        }
                      </p>
                    </div>

                    <div className="page-meta">
                      <span className="page-date">
                        {formatDate(page.createdAt || page.updatedAt)}
                      </span>
                    </div>

                    <div className="page-actions">
                      <Link 
                        to={`/editor/${page.id}`} 
                        className="btn btn-outline btn-sm"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleTogglePublish(page.id, page.status)}
                        className={`btn btn-sm ${
                          page.status === 'published' ? 'btn-secondary' : 'btn-success'
                        }`}
                        disabled={actionLoading[page.id]}
                      >
                        {actionLoading[page.id] ? (
                          <div className="spinner"></div>
                        ) : (
                          page.status === 'published' ? 'Unpublish' : 'Publish'
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
