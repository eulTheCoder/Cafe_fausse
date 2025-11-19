import React, { useState, useEffect } from "react";
import ApiService from "../services/api-service";
import './Menu.css'; 

function Menu() {
    const [data, setData] = useState({
        foods: []
    });

    useEffect(() => {
        ApiService.getMenu()
            .then((response) => {
                setData(response.data);
            })
            .catch((error) => console.error(error));
    }, []);

    // Helper function to group foods by category
    const groupedFoods = data.foods.reduce((obj, food) => {
        const key = food.category;
        if (!obj[key]) obj[key] = [];
        obj[key].push(food);
        return obj;
    }, {});

    return (
        <div className="menu-container">
            <h2 className="main-title">Our Delicious Menu</h2>
            
            {Object.entries(groupedFoods).map(([category, foods]) => (
                <div key={category} className="menu-category-section">
                    <h4 className="menu-category-title">{category}</h4>
                    
                    {/* Horizontal scrolling container for items within the category */}
                    <div className="menu-items-horizontal-scroll">
                        {foods.map((food) => (
                            <div key={food.id || food.name} className="menu-item-card">
                                <div className="menu-item-image-wrapper">
                                    {/* Check if the image string is non-empty before rendering <img> */}
                                    {food.image && food.image.length > 0 ? ( 
                                        <img src={`http://localhost:5000${food.image}`} alt={food.name} className="menu-item-image" />
                                    ) : (
                                        <div className="placeholder-image">No Image</div>
                                    )}
                                </div>
                                <div className="menu-item-info">
                                    <p className="menu-item-name">{food.name}</p>
                                    <p className="menu-item-description">{food.recipe}</p>
                                    <p className="menu-item-price">${food.price.toFixed(2)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );   
}
export default Menu;