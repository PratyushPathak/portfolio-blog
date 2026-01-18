import React, { useState, useEffect } from 'react';

function Admin() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    fetch('http://localhost:5000/api/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error('Error loading posts:', err));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const method = editingId ? 'PUT' : 'POST';
    const url = editingId
      ? `http://localhost:5000/api/posts/${editingId}`
      : 'http://localhost:5000/api/posts';

    fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    })
      .then((res) => res.json())
      .then(() => {
        setTitle('');
        setContent('');
        setEditingId(null);
        loadPosts();
      })
      .catch((err) => console.error('Error saving post:', err));
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setEditingId(post.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      fetch(`http://localhost:5000/api/posts/${id}`, {
        method: 'DELETE',
      })
        .then(() => loadPosts())
        .catch((err) => console.error('Error deleting post:', err));
    }
  };

  return (
    <div>
      <h2>{editingId ? 'Edit Post' : 'Create New Post'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Post Content (Markdown supported)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <button type="submit">{editingId ? 'Update Post' : 'Create Post'}</button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setTitle('');
              setContent('');
              setEditingId(null);
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="admin-posts">
        <h3>Existing Posts</h3>
        {posts.map((post) => (
          <div key={post.id} className="admin-post-item">
            <div>
              <strong>{post.title}</strong>
              <p className="blog-date">
                {new Date(post.created_at).toLocaleDateString()}
              </p>
            </div>
            <div className="admin-post-actions">
              <button onClick={() => handleEdit(post)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(post.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;