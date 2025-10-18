import React, { useState, useEffect } from 'react';
import { MessageSquare, LogOut, Send, Reply, Trash2, UserCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { forumAPI } from './services/api';
import './App.css';

const Login = ({ onLogin, onSwitchToRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      alert('Please enter both username and password');
      return;
    }
    setIsLoading(true);
    try {
      await onLogin(username, password);
    } catch (error) {
      alert('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[500px]">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Welcome Back</h2>
          <p className="text-center text-gray-500 mb-8">Sign in to continue to the forum</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="Enter your username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="Enter your password"
              />
            </div>
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg disabled:opacity-50"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>
          
          <div className="mt-6 text-center">
            <span className="text-gray-600">Don't have an account? </span>
            <button
              onClick={onSwitchToRegister}
              className="text-indigo-600 font-semibold hover:text-indigo-700 transition"
            >
              Create one
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Register = ({ onRegister, onSwitchToLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!username || !password) {
      alert('Please enter both username and password');
      return;
    }
    setIsLoading(true);
    try {
      await onRegister(username, password);
    } catch (error) {
      alert('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[500px]">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Create Account</h2>
          <p className="text-center text-gray-500 mb-8">Join our community today</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleRegister()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="Choose a username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleRegister()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="Choose a password"
              />
            </div>
            <button
              onClick={handleRegister}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg disabled:opacity-50"
            >
              {isLoading ? 'Creating account...' : 'Create Account'}
            </button>
          </div>
          
          <div className="mt-6 text-center">
            <span className="text-gray-600">Already have an account? </span>
            <button
              onClick={onSwitchToLogin}
              className="text-indigo-600 font-semibold hover:text-indigo-700 transition"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CreatePost = ({ onSubmit }) => {
  const [postText, setPostText] = useState('');

  const handleSubmit = () => {
    if (!postText.trim()) {
      alert('Please enter some text for your post');
      return;
    }
    onSubmit(postText);
    setPostText('');
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Send className="w-5 h-5 text-indigo-600" />
        Create New Post
      </h3>
      <textarea
        value={postText}
        onChange={(e) => setPostText(e.target.value)}
        placeholder="What's on your mind? Share with the community..."
        rows="4"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
      />
      <div className="flex justify-end mt-4">
        <button
          onClick={handleSubmit}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-md flex items-center gap-2"
        >
          <Send className="w-4 h-4" />
          Post
        </button>
      </div>
    </div>
  );
};

const CreateReply = ({ onSubmit, onCancel }) => {
  const [replyText, setReplyText] = useState('');

  const handleSubmit = () => {
    if (!replyText.trim()) {
      alert('Please enter a reply');
      return;
    }
    onSubmit(replyText);
    setReplyText('');
  };

  return (
    <div className="mt-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
      <textarea
        value={replyText}
        onChange={(e) => setReplyText(e.target.value)}
        placeholder="Write your reply..."
        rows="3"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
      />
      <div className="flex justify-end gap-3 mt-3">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg transition font-medium"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg transition font-medium flex items-center gap-2"
        >
          <Reply className="w-4 h-4" />
          Reply
        </button>
      </div>
    </div>
  );
};

const PostCard = ({ post, currentUser, onDeletePost, onReply, onDeleteReply }) => {
  const [showReplyInput, setShowReplyInput] = useState(false);

  const handleReplySubmit = (replyText) => {
    onReply(post.id, replyText);
    setShowReplyInput(false);
  };

  // Fix for post deletion - compare with uid field
  const canDeletePost = currentUser && String(currentUser.id) === String(post.uid);

  // Fix for reply deletion - check multiple possible user ID fields
  const canDeleteReply = (reply) => {
    return currentUser && (
      String(currentUser.id) === String(reply.user_id) ||
      String(currentUser.id) === String(reply.uid) ||
      String(currentUser.id) === String(reply.userId)
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-4 border border-gray-100 hover:shadow-lg transition">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center">
            <UserCircle className="w-8 h-8 text-white" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-900">{post.user}</h4>
            {canDeletePost && (
              <button
                onClick={() => onDeletePost(post.id)}
                className="text-red-500 hover:text-red-700 transition p-2 hover:bg-red-50 rounded-lg"
                title="Delete post"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
          <p className="text-gray-700 mb-4 leading-relaxed">{post.post}</p>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowReplyInput(!showReplyInput)}
              className="text-indigo-600 hover:text-indigo-700 transition font-medium text-sm flex items-center gap-1.5 px-3 py-1.5 hover:bg-indigo-50 rounded-lg"
            >
              <Reply className="w-4 h-4" />
              {showReplyInput ? 'Cancel' : 'Reply'}
            </button>
            {post.reply && post.reply.length > 0 && (
              <span className="text-gray-500 text-sm">
                {post.reply.length} {post.reply.length === 1 ? 'reply' : 'replies'}
              </span>
            )}
          </div>

          {showReplyInput && (
            <CreateReply
              onSubmit={handleReplySubmit}
              onCancel={() => setShowReplyInput(false)}
            />
          )}

          {post.reply && post.reply.length > 0 && (
            <div className="mt-4 space-y-3 pl-4 border-l-2 border-indigo-100">
              {post.reply.map((reply, idx) => (
                <div key={idx} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                        <UserCircle className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-900 text-sm">{reply.user}</span>
                        {canDeleteReply(reply) && (
                          <button
                            onClick={() => onDeleteReply(reply.id)}
                            className="text-red-500 hover:text-red-700 transition p-1 hover:bg-red-50 rounded"
                            title="Delete reply"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm">{reply.reply}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadPosts();
    }
  }, [page, user]);

  const loadPosts = async () => {
    setIsLoading(true);
    try {
      const postsData = await forumAPI.getPosts(page);
      setPosts(postsData);
    } catch (error) {
      console.error('Error loading posts:', error);
      alert('Error loading posts');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (username, password) => {
    try {
      const response = await forumAPI.login(username, password);
      console.log('Login response:', response);
      
      if (response && response.success && response.user) {
        setUser({
          id: response.user.id,
          username: response.user.username
        });
      } else {
        throw new Error('Invalid credentials or user not found');
      }
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const handleRegister = async (username, password) => {
    try {
      const response = await forumAPI.register(username, password);
      console.log('Register response:', response);
      
      if (response && response.id) {
        alert('Registration successful! Please login with your new account.');
        setIsRegistering(false);
      } else {
        throw new Error('Registration failed');
      }
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  };

  const handleCreatePost = async (postText) => {
    try {
      const response = await forumAPI.createPost(user.id, postText);
      if (response && response.success) {
        loadPosts();
        alert('Post created successfully!');
      } else {
        throw new Error('Failed to create post');
      }
    } catch (error) {
      console.error('Create post failed:', error);
      alert('Failed to create post');
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    
    try {
      const response = await forumAPI.deletePost(postId);
      if (response && response.success) {
        loadPosts();
        alert('Post deleted successfully!');
      } else {
        throw new Error('Failed to delete post');
      }
    } catch (error) {
      console.error('Delete post failed:', error);
      alert('Failed to delete post');
    }
  };

  const handleReply = async (postId, replyText) => {
    try {
      const response = await forumAPI.replyToPost(user.id, postId, replyText);
      if (response && response.success) {
        loadPosts();
        alert('Reply posted successfully!');
      } else {
        throw new Error('Failed to post reply');
      }
    } catch (error) {
      console.error('Reply failed:', error);
      alert('Failed to post reply');
    }
  };

  const handleDeleteReply = async (replyId) => {
    if (!window.confirm('Are you sure you want to delete this reply?')) return;
    
    try {
      const response = await forumAPI.deleteReply(replyId);
      if (response && response.success) {
        loadPosts();
        alert('Reply deleted successfully!');
      } else {
        throw new Error('Failed to delete reply');
      }
    } catch (error) {
      console.error('Delete reply failed:', error);
      alert('Failed to delete reply');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Forum
                </h1>
                <p className="text-xs text-gray-500">Community Discussion</p>
              </div>
            </div>
            {user && (
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{user.username}</p>
                  <p className="text-xs text-gray-500">Online</p>
                </div>
                <button
                  onClick={() => {
                    setUser(null);
                    setPosts([]);
                    setPage(1);
                  }}
                  className="text-red-600 hover:text-red-700 transition p-2 hover:bg-red-50 rounded-lg"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {user ? (
          <>
            <CreatePost onSubmit={handleCreatePost} />

            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
                <p className="mt-4 text-gray-600">Loading posts...</p>
              </div>
            ) : posts.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center border border-gray-100">
                <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No posts yet. Be the first to start a discussion!</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Recent Discussions</h2>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-sm font-medium text-gray-700">Page {page}</span>
                    <button
                      onClick={() => setPage(p => p + 1)}
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    currentUser={user}
                    onDeletePost={handleDeletePost}
                    onReply={handleReply}
                    onDeleteReply={handleDeleteReply}
                  />
                ))}
              </>
            )}
          </>
        ) : (
          <>
            {isRegistering ? (
              <Register
                onRegister={handleRegister}
                onSwitchToLogin={() => setIsRegistering(false)}
              />
            ) : (
              <Login
                onLogin={handleLogin}
                onSwitchToRegister={() => setIsRegistering(true)}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}