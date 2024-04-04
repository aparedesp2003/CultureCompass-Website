import React from 'react';
import './App.css';
import Login from './Components/Pages/Login';
import Signup from './Components/Pages/Signup';
import NavBar from './Components/Include/NavBar.js';
import Home from './Components/Pages/Home';
import Surveys from './Components/Pages/Surveys';
import Scoreboard from './Components/Pages/Scoreboard';
import 'bootstrap/dist/css/bootstrap.min.css';
import VenezuelaSection from './Components/Pages/Dropdown Pages/Venezuela.js';
import CanadaSection from './Components/Pages/Dropdown Pages/Canada.js';
import ChinaSection from './Components/Pages/Dropdown Pages/China.js';
import PhillipinesSection from './Components/Pages/Dropdown Pages/Phillipines.js';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { AuthProvider } from './AuthContext.js';


function App() {
  return (
    <AuthProvider>
      <Router>
        <NavBar />
        <div className="App">
          <Routes>
            {/* Redirect to login page by default */}
            <Route path="/" element={<Home />} />
            {/* Public routes without NavBar */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            {/* Protected routes with NavBar */}
            <Route element={<ProtectedRoutes />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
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
                  <Route path="/CanadaSection" component={CanadaSection} />
                  <Route path="/ChinaSection" component={ChinaSection} />
                  <Route path="/PhillipinesSection" component={PhillipinesSection} />
                  <Route path="/VenezuelaSection" component={VenezuelaSection} />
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