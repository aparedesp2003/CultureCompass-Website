import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('loggedIn') === 'true');
    const [userDetails, setUserDetails] = useState({
        firstName: localStorage.getItem('firstName') || '',
        lastName: localStorage.getItem('lastName') || '',
        userId: localStorage.getItem('userId') || '' // Add userId to the userDetails state
    });

    useEffect(() => {
        const loggedIn = localStorage.getItem('loggedIn') === 'true';
        if (loggedIn) {
            const firstName = localStorage.getItem('firstName');
            const lastName = localStorage.getItem('lastName');
            const userId = localStorage.getItem('userId'); // Retrieve userId from localStorage
            setUserDetails({ firstName, lastName, userId });
        }
    }, []);

    const login = (firstName, lastName, userId) => {
        setIsLoggedIn(true);
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('firstName', firstName);
        localStorage.setItem('lastName', lastName);
        localStorage.setItem('userId', userId); // Store userId in localStorage
        setUserDetails({ firstName, lastName, userId });
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUserDetails({ firstName: '', lastName: '', userId: '' });
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('firstName');
        localStorage.removeItem('lastName');
        localStorage.removeItem('userId'); // Remove userId from localStorage
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, userDetails, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
