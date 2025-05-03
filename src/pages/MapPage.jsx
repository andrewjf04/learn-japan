import React, { useState, useEffect } from 'react';
import { cities } from '../data/cities.js';
import JapanMapImage from '../assets/map-page-images/JapanMapUnlabeled.svg';
import './MapPage.css';
import CityMarker from '../components/Map/CityMarker';
import CityPopup from '../components/Map/CityPopup';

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
                    setWeather(data); // set the weather, and now it's not loading so set loading to false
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
                    {/* takes from the cities.js data and maps each city using its properties */}
                    {/* top and left are properties that place a city marker relative to the map */}
                    {cities.map(city => (
                        <CityMarker key={city.name} city={city} onSelect={setSelectedCity} />
                    ))}

                    {/* when a city is selected by pressing the city marker the city-popup will show up */}
                    <CityPopup
                        city={selectedCity}
                        weather={weather}
                        loading={loading}
                        error={error}
                        onClose={() => setSelectedCity(null)}
                    />
                </div>
            </section>
        </main>
    );
}

export default MapPage;
