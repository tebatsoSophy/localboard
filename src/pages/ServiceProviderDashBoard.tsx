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
  HiBookmark
} from 'react-icons/hi2';

// Mock data for posts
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
    isLiked: false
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
    isLiked: true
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
    isLiked: false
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
    isLiked: true
  },
  {
    id: 5,
    userName: "Robert Brown",
    userAvatar: "https://i.pravatar.cc/150?img=15",
    problemTitle: "Plumbing Blockage",
    problemImage: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Severe blockage in main drainage line. Water backing up in all sinks. Emergency plumber needed.",
    location: "Staten Island",
    status: "in-progress",
    date: "2024-01-11 11:00 AM",
    likes: 56,
    comments: 22,
    shares: 9,
    isBookmarked: false,
    isLiked: false
  },
  {
    id: 6,
    userName: "Lisa Anderson",
    userAvatar: "https://i.pravatar.cc/150?img=22",
    problemTitle: "Broken Window",
    problemImage: "https://images.unsplash.com/photo-1621967299229-c6a54c66c365?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Window broken due to storm. Need glass replacement and frame repair.",
    location: "Upper East Side",
    status: "pending",
    date: "2024-01-10 03:45 PM",
    likes: 29,
    comments: 7,
    shares: 3,
    isBookmarked: false,
    isLiked: true
  },
  {
    id: 7,
    userName: "David Miller",
    userAvatar: "https://i.pravatar.cc/150?img=30",
    problemTitle: "Heater Not Working",
    problemImage: "https://images.unsplash.com/photo-1586282391156-2c7b5c1ba2c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Heater stopped working in freezing temperatures. Need urgent repair.",
    location: "Harlem, NY",
    status: "resolved",
    date: "2024-01-09 08:30 AM",
    likes: 37,
    comments: 14,
    shares: 5,
    isBookmarked: true,
    isLiked: true
  },
  {
    id: 8,
    userName: "Maria Garcia",
    userAvatar: "https://i.pravatar.cc/150?img=35",
    problemTitle: "Carpet Cleaning",
    problemImage: "https://images.unsplash.com/photo-1572791101904-bf6c84b9f5b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Need professional carpet cleaning for entire house after water damage.",
    location: "Lower Manhattan",
    status: "pending",
    date: "2024-01-08 01:15 PM",
    likes: 22,
    comments: 6,
    shares: 2,
    isBookmarked: false,
    isLiked: false
  },
  {
    id: 9,
    userName: "James Wilson",
    userAvatar: "https://i.pravatar.cc/150?img=40",
    problemTitle: "Garden Fence Repair",
    problemImage: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Wooden fence damaged by storm. Need repair or replacement.",
    location: "Bronx, NY",
    status: "in-progress",
    date: "2024-01-07 10:00 AM",
    likes: 45,
    comments: 18,
    shares: 7,
    isBookmarked: true,
    isLiked: true
  },
  {
    id: 10,
    userName: "Jennifer Lee",
    userAvatar: "https://i.pravatar.cc/150?img=45",
    problemTitle: "Appliance Installation",
    problemImage: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Need help installing new dishwasher and garbage disposal.",
    location: "Williamsburg, Brooklyn",
    status: "resolved",
    date: "2024-01-06 02:30 PM",
    likes: 33,
    comments: 11,
    shares: 4,
    isBookmarked: false,
    isLiked: false
  }
];

function ServiceProviderDashBoard() {
  const [posts, setPosts] = useState(mockPosts);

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
    // In real app, this would trigger a service application process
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

  return (
    <div className="home-page">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Community Problems Feed</h1>
        <p className="page-subtitle">Find problems in your area and offer your services</p>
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
              </div>
              
              <button 
                className={`bookmark-btn ${post.isBookmarked ? 'active' : ''}`}
                onClick={() => handleBookmark(post.id)}
              >
                <HiBookmark />
              </button>
            </div>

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
          <h3 className="sidebar-title">📊 Problem Stats</h3>
          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-label">Total Posts</span>
              <span className="stat-value">10</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Pending</span>
              <span className="stat-value">4</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">In Progress</span>
              <span className="stat-value">3</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Resolved</span>
              <span className="stat-value">3</span>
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
          <h3 className="sidebar-title">⚡ Quick Actions</h3>
          <button className="quick-action-btn">
            Report New Problem
          </button>
          <button className="quick-action-btn">
            View My Requests
          </button>
           <button className="quick-action-btn">
            Notifications
          </button>
          <button className="quick-action-btn">
            My applications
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

export default ServiceProviderDashBoard;