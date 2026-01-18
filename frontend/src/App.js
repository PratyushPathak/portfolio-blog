import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import BlogPost from './components/BlogPost';
import Admin from './components/Admin';
import Login from './components/Login';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <h1>Pratyush Pathak</h1>
          <div className="nav-links">
            <Link to="/">Portfolio</Link>
            <Link to="/blog">Blog</Link>
            {isLoggedIn ? (
              <>
                <Link to="/admin">Admin</Link>
                <span>({username})</span>
              </>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </div>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route
              path="/admin"
              element={
                isLoggedIn ? <Admin /> : <Login setIsLoggedIn={setIsLoggedIn} setUsername={setUsername} />
              }
            />
            <Route
              path="/login"
              element={<Login setIsLoggedIn={setIsLoggedIn} setUsername={setUsername} />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;