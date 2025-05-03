function MenuItem({ food, onSelect }) {
    return (
        <div className="menu-item" onClick={() => onSelect(food)} style={{ cursor: "pointer" }}>
            <div className="menu-item-header">
                <h2 className="menu-item-name">{food.name}</h2>
                <span className="menu-item-price">${food.price}</span>
            </div>
            <p className="menu-item-description">{food.description}</p>
        </div>
    );
}

export default MenuItem;
