import { AiOutlineHome } from 'react-icons/ai';
import { BiRestaurant, BiCalendar } from 'react-icons/bi';
import { MdOutlinePhotoLibrary } from 'react-icons/md';
import { RiMailAddLine } from 'react-icons/ri';
import { FiSettings } from 'react-icons/fi';
import { BsInfoCircle } from 'react-icons/bs';
import { Routes, Route, NavLink } from "react-router-dom";


//import {Routes, Route, NavLink } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Menu from "./components/Menu";
import Reservations from "./components/Reservations";
import Subscribe from "./components/Subscribe";
import Admin from "./components/Admin";
import './App.css';


function App() {
  return (

      <div className="app-container">
        
        {/* Combine the title and nav into a single header */}
        <header className="site-header">
          <div className="logo">
            <h1>Café Fausse</h1>
          </div>
          <nav id="navbar" aria-label="Main navigation">
            <ul>
              <li className="navitem">
                <NavLink to="/" className={({isActive}) => isActive ? "active" : ""}>
                  <AiOutlineHome className="nav-icon" size={24} />
                  <span className="nav-text">Home</span>
                </NavLink>
              </li>
              <li className="navitem">
                <NavLink to="/menu" className={({isActive}) => isActive ? "active" : ""}>
                  <BiRestaurant className="nav-icon" size={24} />
                  <span className="nav-text">Menu</span>
                </NavLink>
              </li>
              <li className="navitem">
                <NavLink to="/reservations" className={({isActive}) => isActive ? "active" : ""}>
                  <BiCalendar className="nav-icon" size={24} />
                  <span className="nav-text">Reservations</span>
                </NavLink>
              </li>
              <li className="navitem">
                <NavLink to="/gallery" className={({isActive}) => isActive ? "active" : ""}>
                  <MdOutlinePhotoLibrary className="nav-icon" size={24} />
                  <span className="nav-text">Gallery</span>
                </NavLink>
              </li>
              <li className="navitem">
                <NavLink to="/subscribe" className={({isActive}) => isActive ? "active" : ""}>
                  <RiMailAddLine className="nav-icon" size={24} />
                  <span className="nav-text">Subscribe</span>
                </NavLink>
              </li>
              <li className="navitem">
                <NavLink to="/admin" className={({isActive}) => isActive ? "active" : ""}>
                  <FiSettings className="nav-icon" size={24} />
                  <span className="nav-text">Admin</span>
                </NavLink>
              </li>
              <li className="navitem">
                <NavLink to="/about" className={({isActive}) => isActive ? "active" : ""}>
                  <BsInfoCircle className="nav-icon" size={24} />
                  <span className="nav-text">About</span>
                </NavLink>
              </li>
            </ul>
          </nav>
        </header>

        <main className="main-content">
          
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/reservations" element={<Reservations />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/subscribe" element={<Subscribe />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/about" element={<About />} />
            </Routes>
          
        </main>

        <footer className="footer">
          {/* ... footer content ... */}
          <div className="footer-content">
            <div className="contact-info">
              <p>Contact Us,</p>
              <p> Email: info@cafefaussee.com,</p> 
              <p>Phone No: (202) 555-4567</p>
            </div>
            <div>
              <p>Opening Hours:</p>
              <p> Monday–Saturday: 5:00PM – 11:00 PM;</p>
              <p> Sunday: 5:00 PM – 9:00 PM </p>
            </div>
            <div className="address">
              <h3>Address</h3>
              <p>1234 Culinary Ave, </p>
              <p>Suite 100, Washington, DC 20002</p>
            </div>
          </div>
        </footer>
      </div>
  );
}

export default App;