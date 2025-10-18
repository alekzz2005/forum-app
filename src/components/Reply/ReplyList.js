import React from 'react';

const ReplyList = ({ replies, currentUser, onDeleteReply }) => {
  // Debug: Log the first reply to see its structure
  if (replies && replies.length > 0) {
    console.log('Reply data sample:', replies[0]);
    console.log('Current user:', currentUser);
  }

  return (
    <div className="replies-list">
      <h5>Replies:</h5>
      {replies.map((reply, id) => {
        // FIX: Check different possible user ID fields
        const canDeleteReply = currentUser && (
          String(currentUser.id) === String(reply.user_id) ||
          String(currentUser.id) === String(reply.uid) ||
          String(currentUser.id) === String(reply.userId) ||
          (reply.user && String(currentUser.id) === String(reply.user.id))
        );

        console.log(`Reply ${id} - Can delete?`, canDeleteReply, {
          currentUserId: currentUser?.id,
          replyUserId: reply.user_id,
          replyUid: reply.uid,
          replyUser: reply.user
        });

        return (
          <div key={id} className="reply-card">
            <p>{reply.reply}</p>
            <div className="reply-meta">
              <span>By: {reply.user}</span>
              {canDeleteReply && (
                <button 
                  onClick={() => onDeleteReply(reply.id)} 
                  className="delete-btn"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReplyList;