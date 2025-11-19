import homePic from './Images/home.webp';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css'; 

//import homePic from './Images/home.webp'; 
import interior from './Images/interior.webp'; 
import SIgnatureDish from './Images/SIgnatureDish.png';
import RachelMalanga from './Images/RachelMalanga.png';


function Home() {
        const [fontSize, setFontSize] = useState(16);
    return(
        <div className="home-page-container">
            
            {/* 1. Stunning Hero Section with Logo/Name */}
            <div className="hero-section" style={{ backgroundImage: `url(${homePic})` }}>
                <div className="hero-overlay">
                    <h1 className="hero-title">Café Fausse</h1>
                    <p className="hero-subtitle">An Experience of Unforgettable Fine Dining</p>
                    <Link to="/reservations" className="cta-button">Reserve Your Table</Link>
                </div>
            </div>

            {/* 2. Unique Story/Cuisine Overview Section */}
            <section className="story-section">
                <div className="story-content">
                    <h2>Our Legacy, Your Experience</h2>
                    <p>
                        Established in 1989 by the visionary Miss Rachel Malanga, Café Fausse has been a pillar of culinary excellence for decades. Our philosophy merges classic French technique with a modern Qatari flair, creating dishes that are both innovative and deeply rooted in tradition. Discover a dining experience crafted with passion and precision.
                    </p>
                    <Link to="/about" className="learn-more-link">Read Our Full Story</Link>
                </div>
                
                <div className="story-image-wrapper">
                    <img src={RachelMalanga} alt="Chef preparing dish" className="story-image" />
                    
                    {/* The caption positioned over the image */}
                    <div className="image-caption">
                        Miss Rachel Malanga
                    </div>
                </div>
            </section>

            {/* 3. Stunning High-Resolution Images of Food/Space (Dish Highlight) */}
            <section className="dish-highlight-section" style={{ backgroundImage: `url(${SIgnatureDish})` }}>
                <div className="dish-highlight-overlay">
                    <h2>The Signature Dish</h2>
                    <p>Experience our acclaimed Saffron Lobster Risotto, a delicate balance of rich flavors and local spices.</p>
                    <Link to="/menu" className="cta-button secondary-button">View Our Menu</Link>
                </div>
            </section>

            {/* 4. Essential Contact Information Section */}
            <section className="contact-info-section">
                <div className="contact-card">
                    <h3>Location</h3>
                    <p>1234 Culinary Ave, Suite 100, Doha, Qatar 12345</p>
                    <p>We are conveniently located near the West Bay shore.</p>
                </div>
                <div className="contact-card">
                    <h3>Hours</h3>
                    <p>Monday–Saturday: 5:00 PM – 11:00 PM</p>
                    <p>Sunday: 5:00 PM – 9:00 PM</p>
                    <p>Lunch service is currently closed.</p>
                </div>
                <div className="contact-card">
                    <h3>Contact Us</h3>
                    <p>Email: <a href="mailto:info@cafefausse.com">info@cafefausse.com</a></p>
                    <p>Phone: <a href="tel:+974-555-4567">(974) 555-4567</a></p>
                    <Link to="/reservations" className="contact-reserve-link">Book Now</Link>
                </div>
            </section>

        </div>
       
        )
}

export default Home;
