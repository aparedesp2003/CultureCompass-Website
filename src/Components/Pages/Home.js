import React, { useState, useEffect } from 'react';
import './LoginStyles.css';
import { Link, useNavigate } from 'react-router-dom';

function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (loggedIn) {
      setIsLoggedIn(true);
      const firstName = localStorage.getItem('firstName'); // Ensure this matches the key you used to store the name
      setUserName(firstName);
    }
  }, []);

  const handleLogout = () => {
    // Clear user session from localStorage
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('firstName'); // Clear the stored name
    setIsLoggedIn(false);
    alert('Logged out successfully!');
    navigate('/login'); // Redirect to login page
  };

  return (
    <div className='container'>
      <div className='card mt-4'>
        <div className='card-body'>
          <h2>Culture Compass Home Page</h2>
          {/* Conditional rendering based on login status */}
          {isLoggedIn ? (
            <p>Welcome back, {userName}!</p>
          ) : (
            <p>Welcome to Culture Compass! Please log in or sign up.</p>
          )}
        </div>
      </div>
      {isLoggedIn ? (
        <div className='btn btn-primary mt-4' onClick={handleLogout}>
          Logout
        </div>
      ) : (
        <>
          <div className='btn btn-primary mt-4 me-2'>
            <Link to="/login" className='text-white'>Login</Link>
          </div>
          <div className='btn btn-primary mt-4'>
            <Link to="/signup" className='text-white'>Sign Up</Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Home;