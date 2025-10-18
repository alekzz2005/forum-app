import React, { useState } from 'react';

const CreateReply = ({ onSubmit, onCancel }) => {
  const [replyText, setReplyText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) {
      alert('Please enter a reply');
      return;
    }
    onSubmit(replyText);
    setReplyText('');
  };

  return (
    <div className="reply-section">
      <form onSubmit={handleSubmit}>
        <textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Write a reply..."
          rows="2"
        />
        <div className="reply-actions">
          <button type="submit" className="reply-btn">
            Post Reply
          </button>
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateReply;