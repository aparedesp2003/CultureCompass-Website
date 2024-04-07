import React from 'react';
import { useAuth } from '../../AuthContext'; // Make sure the import path is correct
import './Content.css';
function Surveys() {
  const { isLoggedIn, userName } = useAuth(); // Use the context to access isLoggedIn and userName
  return (
    <div className='container'>
        <div className='card mt-4'>
        <div className='card-body'>
        <h2>Surveys Page</h2>
        <div className='card mt-4 body'>
        <div className='card-body'>
          <h2>Welcome to Culture Compass!</h2>
          <p>Embark on a journey of cultural discovery, understanding, and connection. Explore surveys, view scoreboards,
            and engage with a community that celebrates the diversity of cultures around the world.
            Let's navigate the rich tapestry of human culture together.</p>
          {/* Use isLoggedIn and userName from AuthContext */}
          {isLoggedIn ? (
            <p>Welcome back, {userName}!</p>
          ) : (
            <p>Please log in or sign up using the navigation bar above.</p>
          )}
        </div>
      </div>
       </div>
     </div>
    </div>
  );
}

export default Surveys;