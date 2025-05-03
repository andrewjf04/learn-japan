function CityPopup({ city, weather, loading, error, onClose }) {
    // when a city is selected by pressing the city marker the city-popup will show up
    if (!city) return null;

    return (
        // when the city-popup is open, clicking outside of it will close it
        <div className="city-popup" onClick={onClose}>
            {/* stop propagation is used to prevent the click event from bubbling up to the parent element */}
            <div className="city-popup-inner" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>Close</button>

                <h2>{city.name}</h2>
                <img src={city.image} alt={city.name} className="city-photo" />

                <div className="weather-section">
                    <h3>Current Weather</h3>
                    {loading && <p>Loading weather...</p>}
                    {error && <p>{error}</p>}
                    {weather && (
                        <div>
                            <p><strong>Temperature:</strong> {weather.main.temp}°F</p>
                            <p><strong>Condition:</strong> {weather.weather[0].description}</p>
                        </div>
                    )}
                </div>

                <p>{city.description}</p>
                <div className="city-facts">
                    <p><strong>Population:</strong> {city.population}</p>
                    <p><strong>Region:</strong> {city.region}</p>
                    <p><strong>Famous Food:</strong> {city.food}</p>
                </div>

                <div>
                    <strong>Landmarks:</strong>
                    <ul>
                        {city.landmarks.map(landmark => (
                            <li key={landmark}>{landmark}</li>
                        ))}
                    </ul>
                </div>

                <p><strong>Fun Fact:</strong> {city.funFact}</p>
                <a href={city.moreInfo} target="_blank" className="more-info-link" rel="noreferrer">
                    Learn more about {city.name}
                </a>
                {/* target="_blank" is used to open the link in a new tab, moreInfo will be a Wikipedia page */}
            </div>
        </div>
    );
}

export default CityPopup;
