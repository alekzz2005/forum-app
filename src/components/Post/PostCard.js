import React, { useState } from 'react';
import ReplyList from '../Reply/ReplyList';
import CreateReply from '../Reply/CreateReply';

const PostCard = ({ post, currentUser, onDeletePost, onReply, onDeleteReply }) => {
  const [showReplyInput, setShowReplyInput] = useState(false);

  const handleReplySubmit = (replyText) => {
    onReply(post.id, replyText);
    setShowReplyInput(false);
  };

  // FIX: Convert IDs to same type for comparison
  const canDeletePost = currentUser && String(currentUser.id) === String(post.uid);

  console.log('Post data:', post);
  console.log('Current user:', currentUser);
  console.log('Can delete post?', canDeletePost);
  console.log('User ID type:', typeof currentUser.id, 'Value:', currentUser.id);
  console.log('Post UID type:', typeof post.uid, 'Value:', post.uid);

  return (
    <div className="post-card">
      <div className="post-header">
        <h4>{post.post}</h4>
        <div className="post-meta">
          <span>By: {post.user}</span>
          <div className="post-actions">
            <button 
              onClick={() => setShowReplyInput(!showReplyInput)}
              className="reply-toggle-btn"
            >
              {showReplyInput ? 'Cancel Reply' : 'Reply'}
            </button>
            {canDeletePost && (
              <button 
                onClick={() => onDeletePost(post.id)} 
                className="delete-btn"
              >
                Delete Post
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Reply Input */}
      {showReplyInput && (
        <CreateReply 
          onSubmit={handleReplySubmit}
          onCancel={() => setShowReplyInput(false)}
        />
      )}

      {/* Replies List */}
      {post.reply && post.reply.length > 0 && (
        <ReplyList 
          replies={post.reply}
          currentUser={currentUser}
          onDeleteReply={onDeleteReply}
        />
      )}
    </div>
  );
};

export default PostCard;