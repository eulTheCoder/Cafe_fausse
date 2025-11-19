import React from 'react';
import './About.css'; // Import the external CSS file

// Import images (ensure image files are in a reachable directory, e.g., './assets/images/')
import ownerPhoto from './Images/Antonio_Rossi.jpg'; 
import ownerPhoto2 from './Images/maria_Lopez.jpg'; 
import employeesGroupPhoto from './Images/TheTeam.png';
import cafeInterior from './Images/home.webp';


const AboutUsPage = () => {
  return (
    <div className="about-us-container">
      <header className="about-us-header">
        <h1 className="about-us-heading">About Café Fausse</h1>
      </header>

      <section className="about-us-section">
        <h2 className="about-us-subheading">Our Story</h2>
        <p className="about-us-paragraph">
          Founded in 2010 by Chef Antonio Rossi and restaurateur Maria Lopez, Café Fausse blends traditional Italian flavors with modern culinary innovation. We started with a simple idea: to create a cozy corner where quality food and creativity come together.
        </p>
        <img src={cafeInterior} alt="Cafe Fausse Interior" className="about-us-main-image" />
      </section>

      <section className="about-us-section">
        <h2 className="about-us-subheading">Our Mission</h2>
        <p className="about-us-paragraph">
          Our mission is to provide an unforgettable dining experience that reflects both quality and creativity. We are committed to excellent food, an inviting atmosphere, and using only the freshest, locally sourced ingredients to support our community and deliver exceptional taste.
        </p>
      </section>

      <section className="about-us-section">
        <h2 className="about-us-subheading">Meet the Founders</h2>
        <div className="about-us-founder-profiles">
          <div className="about-us-profile-card">
            <img src={ownerPhoto} alt="Antonio Rossi and Maria Lopez" className="about-us-profile-image" />
            <img src={ownerPhoto2} alt="Antonio Rossi and Maria Lopez" className="about-us-profile-image" />

            <h3 className="about-us-profile-name">Chef Antonio Rossi & Maria Lopez</h3>
            <p className="about-us-profile-bio">
              Chef Antonio Rossi brings years of experience in traditional Italian cuisine, having trained in some of Italy's finest restaurants. Maria Lopez is the visionary restaurateur behind the warm ambiance and impeccable service that defines Café Fausse. Together, they form the heart of our restaurant.
            </p>
          </div>
        </div>
      </section>

      <section className="about-us-section">
        <h2 className="about-us-subheading">Our Team</h2>
        <p className="about-us-paragraph">
          We are proud of our dedicated team who work tirelessly to make every visit special. Their passion for hospitality is the key to our success.
        </p>
        <img src={employeesGroupPhoto} alt="Café Fausse Employees Group" className="about-us-main-image" />
      </section>
    </div>
  );
};

export default AboutUsPage;
    

