import React, { useState, useEffect } from "react";
// Import the ApiService
import ApiService from "../services/api-service";
// axios import is no longer needed as ApiService handles it
// import axios from "axios"; 
import './ManageNewsLetterTab.css'; 

function ManageNewsLetterTab() {
    // 'subscriberEmails' now holds an array of simple email strings, e.g., ['a@a.com', 'b@b.com']
    const [subscriberEmails, setSubscriberEmails] = useState([]);
    const [subject, setSubject] = useState('');
    const [content, setContent] = useState('');
    const [message, setMessage] = useState('');
    const [messageColor, setMessageColor] = useState('');
    
    // API URLs are now managed within ApiService.js, these are local placeholders
    // const API_URL_SUBSCRIBERS = 'http://localhost:5000/api/subscriber-emails'; 
    // const API_URL_SEND = 'http://localhost:5000/send-newsletter'; 

    useEffect(() => {
        // Call the fetch function when the component mounts
        fetchSubscriberEmails();
    }, []);

    // Function updated to use ApiService and expect/store a simple array of strings
    const fetchSubscriberEmails = async () => {
        try {
            // Use ApiService.getSubscribers()
            const response = await ApiService.getSubscribers(); 
            // The response.data should ideally be an array of email strings from the backend
            // If your backend still returns full objects, you may need a filter here:
            // const emails = response.data.map(subscriber => subscriber.email); 
            setSubscriberEmails(response.data); 
            //alert("i am iside this function");
        } catch (error) {
            //alert("i am iside this error function");
            console.error("Error fetching subscribers:", error);
            setMessage("Error fetching subscriber list.");
            setMessageColor("error");
        }
    };

    const handleSendNewsletter = async (e) => {
        e.preventDefault();
        setMessage('');
        setMessageColor('');

        if (subscriberEmails.length === 0) {
            setMessage("No subscribers found to send a newsletter to.");
            setMessageColor("error");
            return;
        }

        try {
            // Use ApiService.sendNewsletter()
            await ApiService.sendNewsletter(subject, content);

            setMessage("Newsletter sent successfully to all subscribers!");
            setMessageColor("success");
            setSubject('');
            setContent('');
        } catch (error) {
            console.error("Error sending newsletter:", error.response?.data || error.message);
            setMessage("Failed to send newsletter. Check console for details.");
            setMessageColor("error");
        }
    };

    return (
        <div className="newsletter-container">
            <h2>Send Newsletter to Customers</h2>

            {message && <p className={`newsletter-message ${messageColor}`}>{message}</p>}

            <div className="newsletter-content-wrapper">
                <div className="newsletter-form-area">
                    <h3>Compose Email</h3>
                    <form onSubmit={handleSendNewsletter}>
                        <div className="form-group">
                            <label htmlFor="subject">Subject:</label>
                            <input 
                                type="text" 
                                id="subject" 
                                value={subject} 
                                onChange={(e) => setSubject(e.target.value)} 
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="content">Content:</label>
                            <textarea 
                                id="content" 
                                rows={10} 
                                value={content} 
                                onChange={(e) => setContent(e.target.value)} 
                                required 
                            />
                        </div>
                        <button type="submit" className="send-button">Send Newsletter</button>
                    </form>
                </div>

                <div className="subscriber-list-area">
                    {/* Use the length of the email array */}
                    <h3>Subscribers ({subscriberEmails.length})</h3>
                    <ul className="subscriber-list">
                        {/* Map over the simple email strings */}
                        {subscriberEmails.map((emailString) => (
                            <li key={emailString.email}>{emailString.email}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default ManageNewsLetterTab;