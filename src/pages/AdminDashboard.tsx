"use client";

import { useState } from 'react';
import "../styles/generalDashboard.css";
import { Link } from 'react-router-dom';
import { 
  HiMapPin, 
  HiClock, 
  HiCheckCircle, 
  HiExclamationCircle, 
  HiArrowPath,

  HiEllipsisHorizontal,
  HiHeart,
  HiChatBubbleLeft,
  HiShare,
  HiBookmark,
  HiUsers,
  
  HiCheck,
  HiEnvelope,
  HiPhone
} from 'react-icons/hi2';

// Mock data for posts with applications
const mockPosts = [
  {
    id: 1,
    userName: "John Doe",
    userAvatar: "https://i.pravatar.cc/150?img=1",
    problemTitle: "Leaking Water Pipe",
    problemImage: "https://images.unsplash.com/photo-1621967299229-c6a54c66c365?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Water pipe in the kitchen is leaking badly. Need immediate help to fix this issue before it causes more damage.",
    location: "Downtown, New York",
    status: "pending",
    date: "2024-01-15 10:30 AM",
    likes: 24,
    comments: 8,
    shares: 3,
    isBookmarked: false,
    isLiked: false,
    applications: [
      {
        id: 101,
        name: "Mike Plumbing",
        avatar: "https://i.pravatar.cc/150?img=11",
        rating: 4.8,
        reviews: 127,
        experience: "5 years",
        price: "$150",
        status: "pending",
        message: "I can fix this within 2 hours. Licensed and insured.",
        contact: "mike@plumbing.com",
        phone: "+1 (555) 123-4567",
        appliedDate: "2024-01-15 11:30 AM"
      },
      {
        id: 102,
        name: "Aqua Fix Solutions",
        avatar: "https://i.pravatar.cc/150?img=12",
        rating: 4.5,
        reviews: 89,
        experience: "3 years",
        price: "$120",
        status: "accepted",
        message: "Emergency plumbing service available 24/7.",
        contact: "info@aquafix.com",
        phone: "+1 (555) 987-6543",
        appliedDate: "2024-01-15 10:45 AM"
      }
    ]
  },
  {
    id: 2,
    userName: "Sarah Johnson",
    userAvatar: "https://i.pravatar.cc/150?img=5",
    problemTitle: "Broken Air Conditioner",
    problemImage: "https://images.unsplash.com/photo-1586282391156-2c7b5c1ba2c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "AC stopped working during this heatwave. Looking for HVAC specialist to repair or replace if needed.",
    location: "Midtown, Manhattan",
    status: "in-progress",
    date: "2024-01-14 02:15 PM",
    likes: 42,
    comments: 15,
    shares: 6,
    isBookmarked: true,
    isLiked: true,
    applications: [
      {
        id: 201,
        name: "Cool Air Pros",
        avatar: "https://i.pravatar.cc/150?img=13",
        rating: 4.9,
        reviews: 203,
        experience: "8 years",
        price: "$300",
        status: "accepted",
        message: "Certified HVAC technician with parts in stock.",
        contact: "service@coolairpros.com",
        phone: "+1 (555) 456-7890",
        appliedDate: "2024-01-14 03:30 PM"
      }
    ]
  },
  {
    id: 3,
    userName: "Mike Wilson",
    userAvatar: "https://i.pravatar.cc/150?img=8",
    problemTitle: "Electrical Wiring Issue",
    problemImage: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Lights flickering in the entire house. Suspect there's a wiring problem that needs professional attention.",
    location: "Brooklyn Heights",
    status: "resolved",
    date: "2024-01-13 09:45 AM",
    likes: 18,
    comments: 5,
    shares: 2,
    isBookmarked: false,
    isLiked: false,
    applications: []
  },
  {
    id: 4,
    userName: "Emma Davis",
    userAvatar: "https://i.pravatar.cc/150?img=12",
    problemTitle: "Roof Leak Repair",
    problemImage: "https://images.unsplash.com/photo-1572791101904-bf6c84b9f5b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Water dripping from ceiling during rain. Need roofing expert to inspect and fix the leak.",
    location: "Queens, NY",
    status: "pending",
    date: "2024-01-12 04:20 PM",
    likes: 31,
    comments: 12,
    shares: 4,
    isBookmarked: true,
    isLiked: true,
    applications: [
      {
        id: 401,
        name: "Roof Masters",
        avatar: "https://i.pravatar.cc/150?img=14",
        rating: 4.7,
        reviews: 156,
        experience: "10 years",
        price: "$450",
        status: "pending",
        message: "Free inspection and estimate. Licensed roofer.",
        contact: "contact@roofmasters.com",
        phone: "+1 (555) 234-5678",
        appliedDate: "2024-01-12 05:30 PM"
      },
      {
        id: 402,
        name: "Quick Fix Roofing",
        avatar: "https://i.pravatar.cc/150?img=15",
        rating: 4.3,
        reviews: 78,
        experience: "4 years",
        price: "$350",
        status: "rejected",
        message: "Available this weekend for repair.",
        contact: "quickfix@roof.com",
        phone: "+1 (555) 876-5432",
        appliedDate: "2024-01-12 06:15 PM"
      }
    ]
  },
  // ... (other posts remain similar, add applications array to each)
];

function AdminDashboard() {
  const [posts, setPosts] = useState(mockPosts);
  const [showApplications, setShowApplications] = useState<number | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<any>(null);

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  const handleBookmark = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isBookmarked: !post.isBookmarked }
        : post
    ));
  };

  const handleApplyService = (postId: number) => {
    alert(`Applied to provide service for post #${postId}`);
  };

  const toggleApplications = (postId: number) => {
    setShowApplications(showApplications === postId ? null : postId);
    setSelectedApplication(null);
  };

  const handleApplicationAction = (postId: number, appId: number, action: 'accept' | 'reject') => {
    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        const updatedApplications = post.applications.map(app =>
          app.id === appId ? { ...app, status: action === 'accept' ? 'accepted' : 'rejected' } : app
        );
        return { ...post, applications: updatedApplications };
      }
      return post;
    });
    setPosts(updatedPosts);
    alert(`${action === 'accept' ? 'Accepted' : 'Rejected'} application from ${selectedApplication?.name}`);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'status-pending';
      case 'in-progress': return 'status-inprogress';
      case 'resolved': return 'status-resolved';
      default: return '';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'pending': return <HiExclamationCircle className="status-icon" />;
      case 'in-progress': return <HiArrowPath className="status-icon" />;
      case 'resolved': return <HiCheckCircle className="status-icon" />;
      default: return null;
    }
  };

  const getApplicationStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'app-status-pending';
      case 'accepted': return 'app-status-accepted';
      case 'rejected': return 'app-status-rejected';
      default: return '';
    }
  };

  return (
    <div className="home-page">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard - Problem Management</h1>
        <p className="page-subtitle">Manage community problems and service provider applications</p>
      </div>

      {/* Posts Container */}
      <div className="posts-container">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            {/* Post Header */}
            <div className="post-header">
              <div className="user-info">
                <img 
                  src={post.userAvatar} 
                  alt={post.userName} 
                  className="user-avatar"
                />
                <div>
                  <h3 className="user-name">{post.userName}</h3>
                  <div className="post-meta">
                    <span className="post-date">
                      <HiClock className="meta-icon" />
                      {post.date}
                    </span>
                    <span className={`post-status ${getStatusColor(post.status)}`}>
                      {getStatusIcon(post.status)}
                      {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                    </span>
                    {post.applications.length > 0 && (
                      <span className="applications-count">
                        <HiUsers className="meta-icon" />
                        {post.applications.length} application(s)
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button className="more-options">
                <HiEllipsisHorizontal />
              </button>
            </div>

            {/* Post Content */}
            <div className="post-content">
              <h2 className="problem-title">{post.problemTitle}</h2>
              <p className="problem-description">{post.description}</p>
              
              <div className="location-info">
                <HiMapPin className="location-icon" />
                <span>{post.location}</span>
              </div>

              {/* Problem Image */}
              <div className="problem-image-container">
                <img 
                  src={post.problemImage} 
                  alt={post.problemTitle}
                  className="problem-image"
                />
              </div>
            </div>

            {/* Post Actions */}
            <div className="post-actions">
              <div className="action-buttons">
                <button 
                  className={`action-btn like-btn ${post.isLiked ? 'active' : ''}`}
                  onClick={() => handleLike(post.id)}
                >
                  <HiHeart />
                  <span>Like</span>
                  {post.likes > 0 && <span className="count">{post.likes}</span>}
                </button>
                
                <button className="action-btn comment-btn">
                  <HiChatBubbleLeft />
                  <span>Comment</span>
                  {post.comments > 0 && <span className="count">{post.comments}</span>}
                </button>
                
                <button className="action-btn share-btn">
                  <HiShare />
                  <span>Share</span>
                  {post.shares > 0 && <span className="count">{post.shares}</span>}
                </button>

                {/* View Applications Button */}
                <button 
                  className={`action-btn applications-btn ${post.applications.length > 0 ? 'has-applications' : ''}`}
                  onClick={() => toggleApplications(post.id)}
                >
                  <HiUsers />
                  <span>Applications</span>
                  {post.applications.length > 0 && (
                    <span className="count">{post.applications.length}</span>
                  )}
                </button>
              </div>
              
              <button 
                className={`bookmark-btn ${post.isBookmarked ? 'active' : ''}`}
                onClick={() => handleBookmark(post.id)}
              >
                <HiBookmark />
              </button>
            </div>

            {/* Applications Panel */}
            {showApplications === post.id && (
              <div className="applications-panel">
                <div className="applications-header">
                  <h3>Service Provider Applications ({post.applications.length})</h3>
                  <button 
                    className="close-panel-btn"
                    onClick={() => setShowApplications(null)}
                  >
                    
                  </button>
                </div>
                
                {post.applications.length === 0 ? (
                  <div className="no-applications">
                    <HiUsers className="no-apps-icon" />
                    <p>No applications yet</p>
                  </div>
                ) : (
                  <div className="applications-list">
                    {post.applications.map((app) => (
                      <div 
                        key={app.id} 
                        className={`application-card ${getApplicationStatusColor(app.status)}`}
                        onClick={() => setSelectedApplication(app)}
                      >
                        <div className="application-header">
                          <img src={app.avatar} alt={app.name} className="provider-avatar" />
                          <div className="provider-info">
                            <h4>{app.name}</h4>
                            <div className="provider-details">
                              <span className="rating">⭐ {app.rating} ({app.reviews} reviews)</span>
                              <span className="experience">📅 {app.experience} experience</span>
                              <span className="price">💰 {app.price}</span>
                            </div>
                          </div>
                          <span className={`application-status ${getApplicationStatusColor(app.status)}`}>
                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                          </span>
                        </div>
                        <p className="application-message">{app.message}</p>
                        <div className="application-footer">
                          <span className="applied-date">Applied: {app.appliedDate}</span>
                          <div className="application-actions">
                            <button 
                              className={`action-btn accept-btn ${app.status === 'accepted' ? 'active' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleApplicationAction(post.id, app.id, 'accept');
                              }}
                              disabled={app.status === 'accepted'}
                            >
                              <HiCheck /> Accept
                            </button>
                            <button 
                              className={`action-btn reject-btn ${app.status === 'rejected' ? 'active' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleApplicationAction(post.id, app.id, 'reject');
                              }}
                              disabled={app.status === 'rejected'}
                            >
                               Reject
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Application Details Modal */}
            {selectedApplication && (
              <div className="modal-overlay" onClick={() => setSelectedApplication(null)}>
                <div className="application-modal" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header">
                    <h3>Application Details</h3>
                    <button className="close-modal" onClick={() => setSelectedApplication(null)}>
                     
                    </button>
                  </div>
                  <div className="modal-content">
                    <div className="modal-profile">
                      <img src={selectedApplication.avatar} alt={selectedApplication.name} />
                      <div>
                        <h2>{selectedApplication.name}</h2>
                        <p className="modal-rating">⭐ {selectedApplication.rating} ({selectedApplication.reviews} reviews)</p>
                      </div>
                    </div>
                    <div className="modal-details">
                      <div className="detail-item">
                        <strong>Experience:</strong> {selectedApplication.experience}
                      </div>
                      <div className="detail-item">
                        <strong>Proposed Price:</strong> {selectedApplication.price}
                      </div>
                      <div className="detail-item">
                        <strong>Status:</strong> 
                        <span className={`status-badge ${getApplicationStatusColor(selectedApplication.status)}`}>
                          {selectedApplication.status}
                        </span>
                      </div>
                      <div className="detail-item">
                        <strong>Applied:</strong> {selectedApplication.appliedDate}
                      </div>
                    </div>
                    <div className="modal-message">
                      <h4>Message from Provider:</h4>
                      <p>{selectedApplication.message}</p>
                    </div>
                    <div className="modal-contact">
                      <h4>Contact Information:</h4>
                      <div className="contact-info">
                        <span><HiEnvelope /> {selectedApplication.contact}</span>
                        <span><HiPhone /> {selectedApplication.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="modal-actions">
                    <button 
                      className={`modal-btn accept-btn ${selectedApplication.status === 'accepted' ? 'active' : ''}`}
                      onClick={() => {
                        handleApplicationAction(post.id, selectedApplication.id, 'accept');
                        setSelectedApplication(null);
                      }}
                      disabled={selectedApplication.status === 'accepted'}
                    >
                      <HiCheck /> Accept Application
                    </button>
                    <button 
                      className={`modal-btn reject-btn ${selectedApplication.status === 'rejected' ? 'active' : ''}`}
                      onClick={() => {
                        handleApplicationAction(post.id, selectedApplication.id, 'reject');
                        setSelectedApplication(null);
                      }}
                      disabled={selectedApplication.status === 'rejected'}
                    >
                      Reject Application
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Apply Service Button */}
            <div className="service-section">
              <button 
                className="apply-service-btn"
                onClick={() => handleApplyService(post.id)}
              >
                Apply to Provide Service
              </button>
              <p className="service-note">
                Qualified service providers can apply to solve this problem
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar - Additional Info */}
      <div className="sidebar">
        <div className="sidebar-card">
          <h3 className="sidebar-title">📊 Admin Stats</h3>
          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-label">Total Posts</span>
              <span className="stat-value">{posts.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Pending Apps</span>
              <span className="stat-value">
                {posts.reduce((total, post) => total + post.applications.filter(app => app.status === 'pending').length, 0)}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Active Issues</span>
              <span className="stat-value">
                {posts.filter(post => post.status !== 'resolved').length}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Resolved</span>
              <span className="stat-value">
                {posts.filter(post => post.status === 'resolved').length}
              </span>
            </div>
          </div>
        </div>

        <div className="sidebar-card">
          <h3 className="sidebar-title">📍 Popular Locations</h3>
          <ul className="locations-list">
            <li>Manhattan</li>
            <li>Brooklyn</li>
            <li>Queens</li>
            <li>Bronx</li>
            <li>Staten Island</li>
          </ul>
        </div>

        <div className="sidebar-card">
          <h3 className="sidebar-title">⚡ Admin Actions</h3>
          <button className="quick-action-btn">
            Make an Announcement
          </button>
          <button className="quick-action-btn">
            Pending Service Providers Applications
          </button>
            <Link to="/">
         
           <button className="quick-action-btn">
           Sign Out
          </button>

        </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;