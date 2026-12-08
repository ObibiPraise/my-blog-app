// CreateBlog.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateBlog({ onAddPost }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newPost = {
      id: Date.now(), // Replace with database ID in production
      title,
      body,
      author,
      date: new Date().toLocaleDateString()
    };

    // Pass data up to parent state OR send a POST request to your backend API
    if (onAddPost) onAddPost(newPost);

    // Redirect back to the homepage after creating
    navigate('/');
  };

  return (
    <div className="create-blog">
      <h2>Write a New Blog Post</h2>
      <form onSubmit={handleSubmit}>
        <label>Blog Title:</label>
        <input 
          type="text" 
          required 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Author:</label>
        <input 
          type="text" 
          required 
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <label>Content:</label>
        <textarea 
          required 
          rows="8"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button type="submit">Publish Post</button>
      </form>
    </div>
  );
}

export default CreateBlog;
