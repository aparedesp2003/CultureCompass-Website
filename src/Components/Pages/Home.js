import React from 'react'
import './LoginStyles.css'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className='container'>
      <div className='card mt-4'>
        <div className='card-body'>
          <h2>Culture Compass Home Page</h2>
        </div>
      </div>
      <div className='btn btn-primary mt-4 me-2'>
        <Link to="/login" className='text-white'>Login</Link>
      </div>
      <div className='btn btn-primary mt-4'>
        <Link to="/signup" className='text-white'>Sign Up</Link>
      </div>
    </div>
  );
}

export default Home;