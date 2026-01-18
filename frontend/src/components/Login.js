import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ setIsLoggedIn, setUsername }) {
  const [usernameInput, setUsernameInput] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: usernameInput }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setIsLoggedIn(true);
          setUsername(data.username);
          navigate('/admin');
        }
      })
      .catch((err) => {
        console.error('Error logging in:', err);
        setError('Login failed');
      });
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username (try 'admin')"
          value={usernameInput}
          onChange={(e) => setUsernameInput(e.target.value)}
          required
        />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit">Login</button>
      </form>
      <p style={{ marginTop: '1rem', color: '#666' }}>
        Note: Currently using simple username login. JWT authentication coming
        soon!
      </p>
    </div>
  );
}

export default Login;