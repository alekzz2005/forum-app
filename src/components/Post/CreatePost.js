import React, { useState } from 'react';

const CreatePost = ({ onSubmit }) => {
  const [postText, setPostText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!postText.trim()) {
      alert('Please enter some text for your post');
      return;
    }
    onSubmit(postText);
    setPostText('');
  };

  return (
    <div className="create-post">
      <h3>Create New Post</h3>
      <form onSubmit={handleSubmit}>
        <textarea
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          placeholder="What's on your mind?"
          rows="4"
        />
        <button type="submit" className="post-btn">Post</button>
      </form>
    </div>
  );
};

export default CreatePost;