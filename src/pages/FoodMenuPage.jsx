import React, { useState } from "react";
import { foods } from "../data/foods";
import "./FoodMenuPage.css";
import MenuItem from "../components/FoodMenu/MenuItem";
import FoodPopup from "../components/FoodMenu/FoodPopup";

function FoodMenuPage() {
    const [selectedFood, setSelectedFood] = useState(null);

    return (
        <main className="food-menu-page">
            <h1 className="menu-title">Japanese Restaurant Menu</h1>
            <p className="food-menu-instructions">Click a menu item to learn how it's made!</p>
            <div className="menu-section">
                {/* food items are imported from foods.js */}
                {foods.map(food => (
                    <MenuItem key={food.name} food={food} onSelect={setSelectedFood} />
                ))}
            </div>

            {/* only show the popup if a food item is selected */}
            <FoodPopup food={selectedFood} onClose={() => setSelectedFood(null)} />
        </main>
    );
}

export default FoodMenuPage;
