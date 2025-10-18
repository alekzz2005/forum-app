import axios from 'axios';

const API_BASE_URL = 'http://hyeumine.com';

const axiosConfig = {
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded'
  }
};

// Helper function to convert object to URL-encoded form data
const toFormData = (data) => {
  const formData = new URLSearchParams();
  for (const key in data) {
    formData.append(key, data[key]);
  }
  return formData;
};

// API Calls
export const forumAPI = {
  // Get posts with pagination
  getPosts: async (page = 1) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/forumGetPosts.php?page=${page}`);
      console.log('GET Posts Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw new Error('Failed to fetch posts');
    }
  },

  // Login user
  login: async (username, password) => {
    try {
      const formData = toFormData({ username, password });
      const response = await axios.post(
        `${API_BASE_URL}/forumLogin.php`,
        formData,
        axiosConfig
      );
      console.log('Login Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw new Error('Login request failed');
    }
  },

  // Register new user
  register: async (username, password) => {
    try {
      const formData = toFormData({ username, password });
      const response = await axios.post(
        `${API_BASE_URL}/forumCreateUser.php`,
        formData,
        axiosConfig
      );
      console.log('Register Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Registration error:', error);
      throw new Error('Registration request failed');
    }
  },

  // Create new post
  createPost: async (userId, postText) => {
    try {
      const formData = toFormData({ 
        id: userId, 
        post: postText 
      });
      const response = await axios.post(
        `${API_BASE_URL}/forumNewPost.php`,
        formData,
        axiosConfig
      );
      console.log('Create Post Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Create post error:', error);
      throw new Error('Failed to create post');
    }
  },

  // Delete post
  deletePost: async (postId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/forumDeletePost.php?id=${postId}`);
      console.log('Delete Post Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Delete post error:', error);
      throw new Error('Failed to delete post');
    }
  },

  // Reply to post
  replyToPost: async (userId, postId, replyText) => {
    try {
      const formData = toFormData({
        user_id: userId,
        post_id: postId,
        reply: replyText
      });
      const response = await axios.post(
        `${API_BASE_URL}/forumReplyPost.php`,
        formData,
        axiosConfig
      );
      console.log('Reply Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Reply error:', error);
      throw new Error('Failed to post reply');
    }
  },

  // Delete reply
  deleteReply: async (replyId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/forumDeleteReply.php?id=${replyId}`);
      console.log('Delete Reply Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Delete reply error:', error);
      throw new Error('Failed to delete reply');
    }
  }
};