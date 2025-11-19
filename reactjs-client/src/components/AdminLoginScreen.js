// AdminLoginScreen.js
import React, { useState } from 'react';
import ApiService from "../services/api-service";
import axios from 'axios'; // Import axios
import './AdminLoginScreen.css'; 

const AdminLoginScreen = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Define your backend API URL
    const API_LOGIN_URL = 'http://localhost:5000/login'; // Adjust this to your actual Flask endpoint

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
         ApiService.login(username,password).then(
          (response) => {
            if (response.data.message === "Success") {
                // You might save a token here if your backend provides one
                onLoginSuccess(true); 
            } else {
                // Handle cases where the status is OK but the message indicates failure (less common but possible)
                setError('Invalide username or password.');
            }
          },
          (err) => {
             setError('Login failed');
          }
        );
        /*try {
            // Send a POST request to the backend with username and password
            const response = await axios.post(API_LOGIN_URL, {
                username: username,
                password: password
            });

            // Assuming the backend sends a success status (e.g., status 200 OK) on valid login
            if (response.status === 200 && response.data.message === "Login successful") {
                // You might save a token here if your backend provides one
                onLoginSuccess(true); 
            } else {
                // Handle cases where the status is OK but the message indicates failure (less common but possible)
                setError(response.data.message || 'Login failed');
            }

        } catch (err) {
            // This block handles network errors or backend errors (e.g., status 401 Unauthorized)
            if (err.response && err.response.status === 401) {
                setError('Invalid username or password.');
            } else {
                setError('An error occurred. Please try again later.');
            }
            console.error("Login API error:", err);
        }*/
    };

    return (
        <div className="admin-login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <h2>Admin Login</h2>
                {error && <p className="error-message">{error}</p>}
                <div className="form-group">
                    <label htmlFor="username">Username:</label>
                    <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button type="submit" className="login-button">Log In</button>
            </form>
        </div>
    );
};

export default AdminLoginScreen;