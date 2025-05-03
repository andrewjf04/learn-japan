function FoodPopup({ food, onClose }) {
    if (!food) return null; // only show the popup if a food item is selected

    return (
        <div className="popup-overlay" onClick={onClose}>
            {/* stop the popup from closing when clicking inside the content box */}
            <div className="popup-inner" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>Close</button>
                <h2>How {food.name} is Made</h2>
                <img src={food.image} alt={food.name} className="popup-image" />
                <p className="how-to-make">{food.recipe}</p>
            </div>
        </div>
    );
}

export default FoodPopup;
