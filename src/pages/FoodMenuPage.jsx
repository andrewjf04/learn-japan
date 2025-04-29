import React, { useState } from "react";
import { foods } from "../data/foods";
import "./FoodMenuPage.css";

function FoodMenuPage() {
    const [selectedFood, setSelectedFood] = useState(null);

    return (
        <main className="food-menu-page">
            <h1 className="menu-title">Japanese Restaurant Menu</h1>
            <p className="food-menu-instructions">Click a menu item to learn how its made!</p>
            <div className="menu-section">
                {/* food items are imported from foods.js */}
                {foods.map(food => (
                    <div
                        key={food.name}
                        className="menu-item"
                        onClick={() => setSelectedFood(food)}
                        style={{ cursor: "pointer" }}
                    >
                        <div className="menu-item-header">
                            <h2 className="menu-item-name">{food.name}</h2>
                            <span className="menu-item-price">${food.price}</span>
                        </div>
                        <p className="menu-item-description">{food.description}</p>
                    </div>
                ))}
            </div>

            {/* only show the popup if a food item is selected */}
            {selectedFood && (

                <div className="popup-overlay" onClick={() => setSelectedFood(null)}>
                    {/* when the popup is open, clicking outside of it will close it */}
                    <div className="popup-inner" onClick={e => e.stopPropagation()}>
                        {/* stop propagation is used to prevent the click event from bubbling up to the parent element */}
                        <button className="close-btn" onClick={() => setSelectedFood(null)}>Close</button>
                        <h2>How to Make {selectedFood.name}</h2>
                        <p className="how-to-make">{selectedFood.recipe}</p>
                    </div>
                </div>
            )}
        </main>
    );
}

export default FoodMenuPage;
