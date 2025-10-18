import React from 'react';
import PostCard from './PostCard';

const PostList = ({ posts, currentUser, onDeletePost, onReply, onDeleteReply, page, onPageChange }) => {
  if (!posts || posts.length === 0) {
    return (
      <div className="posts-list">
        <h3>Forum Posts</h3>
        <p>No posts found.</p>
      </div>
    );
  }

  return (
    <div className="posts-list">
      <h3>Forum Posts</h3>
      
      {/* Pagination */}
      <div className="pagination">
        <button 
          onClick={() => onPageChange(page - 1)} 
          disabled={page === 1}
        >
          Previous Page
        </button>
        <span>Page {page}</span>
        <button onClick={() => onPageChange(page + 1)}>
          Next Page
        </button>
      </div>

      {/* Posts */}
      {posts.map((post, i) => (
        <PostCard
          key={i}
          post={post}
          currentUser={currentUser}
          onDeletePost={onDeletePost}
          onReply={onReply}
          onDeleteReply={onDeleteReply}
        />
      ))}
    </div>
  );
};

export default PostList;