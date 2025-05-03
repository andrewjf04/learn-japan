import React, { useState, useEffect } from 'react';
import { cities } from '../data/cities.js';
import JapanMapImage from '../assets/map-page-images/JapanMapUnlabeled.svg';
import './MapPage.css';

const API_KEY = "91e1164b3b5dae56f637a103fcdf23ab";

function MapPage() {

    const [selectedCity, setSelectedCity] = useState(null);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (selectedCity) {
            setLoading(true); // when fetching we want it to show the loading text
            setWeather(null);
            setError(null);
            fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${selectedCity.lat}&lon=${selectedCity.lon}&appid=${API_KEY}&units=imperial`
            )
                .then(res => {
                    if (!res.ok) {
                        throw new Error("fetching weather from api fialed");
                    };
                    return res.json();
                })
                .then(data => {
                    setWeather(data); // set the weather, and now its not loading so set loading to false
                    setLoading(false);
                })
                .catch(err => {
                    setError("weather data not available");
                    setLoading(false);
                });
        }
    }, [selectedCity]);

    return (
        <main className="map-page">
            <h2 className="map-page-title">Country Map of Japan</h2>
            <p className="map-page-instructions">Click a map marker to learn more!</p>

            <section className="map-section">
                <div className="map-container">
                    <img src={JapanMapImage} alt="Map of Japan" className="japan-map" />
                    { /* takes from the cities.js data and maps each city using its properties */}
                    { /* top and left are properties that place a city marker relative to the map */}
                    {cities.map((city) => (
                        <button
                            key={city.name}
                            className="map-marker"
                            style={{ top: city.top, left: city.left }}
                            onClick={() => setSelectedCity(city)}
                            title={city.name}
                        />
                    ))}
                    { /* when a city is selected by pressing the city marker the city-popup will show up */}
                    {selectedCity && (
                        /* when the city-popup is open, clicking outside of it will close it */
                        < div className="city-popup" onClick={() => setSelectedCity(null)}>
                            {/* stop propagation is used to prevent the click event from bubbling up to the parent element */}
                            <div className="city-popup-inner" onClick={e => e.stopPropagation()}>

                                <button className="close-btn" onClick={() => setSelectedCity(null)}>Close</button>

                                <h2>{selectedCity.name}</h2>
                                <img src={selectedCity.image} alt={selectedCity.name} className="city-photo" />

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

                                <p>{selectedCity.description}</p>
                                <div className="city-facts">
                                    <p><strong>Population:</strong> {selectedCity.population}</p>
                                    <p><strong>Region:</strong> {selectedCity.region}</p>
                                    <p><strong>Famous Food:</strong> {selectedCity.food}</p>
                                </div>

                                <div>
                                    <strong>Landmarks:</strong>
                                    <ul>
                                        {selectedCity.landmarks.map(landmark => <li key={landmark}>{landmark}</li>)}
                                    </ul>
                                </div>
                                <p><strong>Fun Fact:</strong> {selectedCity.funFact}</p>
                                <a href={selectedCity.moreInfo} target="_blank" className="more-info-link">
                                    Learn more about {selectedCity.name}
                                </a>
                                {/* target="_blank" is used to open the link in a new tab, moreinfo will be a wikipedia page */}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </main >
    );
}

export default MapPage;
