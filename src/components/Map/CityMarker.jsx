function CityMarker({ city, onSelect }) {
    return (
        <button
            className="map-marker"
            style={{ top: city.top, left: city.left }}
            onClick={() => onSelect(city)}
            title={city.name}
        />
    );
}

export default CityMarker;
