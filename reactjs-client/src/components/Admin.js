import React, { useState, useEffect } from "react";
import ApiService from "../services/api-service";
import axios from "axios";
import './Admin.css'; 
import ManageMenuItemsTab from './ManageMenuItemsTab.js';      // Must import them
import ManageReservationsTab from './ManageReservationsTab.js'; // Must import them
import ManageNewsLetterTab from './ManageNewsLetterTab.js'; // Must import them
import AdminLoginScreen from './AdminLoginScreen.js';

function Admin() { // This is the main component
    const [activeTab, setActiveTab] = useState('menu');
    const [isAuthenticated, setIsAuthenticated] = useState(false); 

    const renderTabContent = () => {
        if (activeTab === 'menu') {
            return <ManageMenuItemsTab />;
        } else if (activeTab === 'reservations') {
            return <ManageReservationsTab />;
        }
        else if(activeTab === 'newsLetter') {
            return <ManageNewsLetterTab />;
        }
    };

    const handleLoginSuccess = (successStatus) => {
        setIsAuthenticated(successStatus);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        // Clear any stored tokens/sessions here
    };

    if (!isAuthenticated) {
        return <AdminLoginScreen onLoginSuccess={handleLoginSuccess} />;
    }

    // VVV You MUST return the JSX from the main function VVV
    return (
        <div className="admin-dashboard-container">
            <header className="admin-header-controls">
                <h1>Admin Dashboard</h1>
                <button onClick={handleLogout} className="logout-button">Log Out</button>
            </header>

            {/* Horizontal Tabs Navigation Controls */}
            <div className="tabs-container">
                <button onClick={() => setActiveTab('menu')} 
                        className={activeTab === 'menu' ? 'tab-button active' : 'tab-button'}>
                    Manage Menu Items
                </button>
                <button onClick={() => setActiveTab('reservations')} 
                        className={activeTab === 'reservations' ? 'tab-button active' : 'tab-button'}>
                    Manage Reservations
                </button>
                <button onClick={() => setActiveTab('newsLetter')} 
                        className={activeTab === 'newsLetter' ? 'tab-button active' : 'tab-button'}>
                    Send Newsletter to Customers
                </button>
            </div>

            {/* Content Area (Renders the selected tab component) */}
            <div className="tab-content-area">
                {renderTabContent()}
            </div>
        </div>
    );
}



export default Admin;