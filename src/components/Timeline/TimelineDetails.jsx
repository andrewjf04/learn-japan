function TimelineDetails({ event }) {
    return (
        <div className="timeline-details">
            <p className="timeline-short">{event.description}</p>
            {event.image && (
                <img src={event.image} alt={event.title} className="timeline-img" />
            )}
        </div>
    );
}

export default TimelineDetails;
