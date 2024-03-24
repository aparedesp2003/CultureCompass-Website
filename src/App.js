import React from 'react';
import './App.css';
import Login from './Components/Pages/Login';
import Signup from './Components/Pages/Signup';
import NavBar from './Components/Include/NavBar.js';
import Home from './Components/Pages/Home';
import Surveys from './Components/Pages/Surveys';
import Scoreboard from './Components/Pages/Scoreboard';

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Redirect to login page by default */}
          <Route path="/" element={<Navigate to="/login" />} />
          {/* Public routes without NavBar */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* Protected routes with NavBar */}
          <Route element={<ProtectedRoutes />} />
        </Routes>
      </div>
    </Router>
  );
}

// Define a separate component for routes that require authentication
function ProtectedRoutes() {
  return (
    <>
      {/* Render the NavBar only for routes except login and signup */}
      <Route
        path="/"
        element={
          <Route
            path="/"
            element={
              <>
                <NavBar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/surveys" element={<Surveys />} />
                  <Route path="/scoreboard" element={<Scoreboard />} />
                </Routes>
              </>
            }
          />
        }
      />
    </>
  );
}

export default App;