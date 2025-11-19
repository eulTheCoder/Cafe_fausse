import myImage1 from './Images/interior.webp'; 
import CuttleryAward from './Images/CuttleryAward.png'; 
import RestaurantOfTheYear from './Images/RestaurantOfTheYear.png';
import myImage2 from './Images/specialEvent.webp'; 
import profilePic1 from './Images/profilePic1.png'; 
import BestFineDining from './Images/BestFineDining.png'; 
import profilePic3 from './Images/profilePic3.png'; 
import './Gallery.css'; 
function Gallery() {
        

    return (
        <div>
        <div class="section-title">
            <h2>Gallery</h2>
        </div>
        <div class="section-subtitle">
            <h2>Exquisite Interior and Dishes specially made for you</h2>
        </div>

        
        <div class="gallery-container">
            <div class="gallery-item">
                <img src={myImage1} alt="Description 1" class="gallery-image" />
            </div>
            <div class="gallery-item">
                <img src={myImage2} alt="Description 1" class="gallery-image" />
            </div>
            <div class="gallery-item">
                <img src={myImage1} alt="Description 1" class="gallery-image" />
            </div>
        </div>

        
        <div class="section-title">
            <h2>Awards</h2>
        </div>
        <div class="awards-container">
            <div class="award-item">
                <div class="award-vertical-container">
                    <img src={CuttleryAward} alt="Description 1" class="award-image" />
                    <p class="award-caption">Culinary Excellence Award – 2022</p>
                </div>
            </div>
            <div class="award-item">
                <div class="award-vertical-container">
                    <img src={RestaurantOfTheYear} alt="Description 1" class="award-image" />
                    <p class="award-caption">Restaurant of the Year – 2023 </p>
                </div>
            </div>
            <div class="award-item">
                <div class="award-vertical-container">
                    <img src={BestFineDining} alt="Description 1" class="award-image" />
                    <p class="award-caption">Best Fine Dining Experience_Foodie Magazine, 2023</p>
                </div>
            </div>
        </div>

        
        <div class="section-title">
            <h2>Customer Feedback</h2>
        </div>
        <div class="feedback-container">
            
            
            <div class="feedback-card">
                <div class="user-info">
                    <img src={profilePic3} alt="User 1" class="profile-pic" />
                    <div class="user-details">
                        <p class="user-name">Jane Doe</p>
                        <p class="user-country">USA</p>
                    </div>
                </div>
                <div class="feedback-content">
                    <p>This restaurant is amazing! The food is delicious and the service is top-notch.</p>
                </div>
            </div>

            
            <div class="feedback-card">
                <div class="user-info">
                    <img src={profilePic1} alt="User 2" class="profile-pic" />
                    <div class="user-details">
                        <p class="user-name">John Smith</p>
                        <p class="user-country">UK</p>
                    </div>
                </div>
                <div class="feedback-content">
                    <p>I had a great experience at this restaurant. The atmosphere is cozy and the staff is very friendly.</p>
                </div>
            </div>
        </div>
    </div>
    )
}

export default Gallery;

