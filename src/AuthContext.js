import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Initialize isLoggedIn based on localStorage
    const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('loggedIn') === 'true');
    // Add state for storing user's firstName
    const [userName, setUserName] = useState(localStorage.getItem('firstName') || '');

    useEffect(() => {
        // Check if user is logged in and update state accordingly
        const loggedIn = localStorage.getItem('loggedIn') === 'true';
        const storedName = localStorage.getItem('firstName');
        setIsLoggedIn(loggedIn);
        if (loggedIn && storedName) {
            setUserName(storedName);
        }
    }, []);

    const login = (firstName) => {
        setIsLoggedIn(true);
        localStorage.setItem('loggedIn', 'true');
        setUserName(firstName); // Update state
        localStorage.setItem('firstName', firstName);
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUserName('');
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('firstName');
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, login, logout, userName }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);