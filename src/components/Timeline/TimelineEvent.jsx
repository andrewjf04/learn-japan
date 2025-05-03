import TimelineDetails from "./TimelineDetails";

function TimelineEvent({ event, index, selected, onSelect }) {
    const isActive = selected === index;

    return (
        <div
            className={`timeline-event${isActive ? " active" : ""}`}
            onClick={() => onSelect(isActive ? null : index)}
        >
            {/* for each event, they will have class timeline-event, however if you clicked on it,
                it will set its selected to its index which will then add the class active.
                If it has already been selected and is selected again then we make it unselected */}
            <div className="timeline-dot" />
            <div className="timeline-content">
                <span className="timeline-year">{event.year}</span>
                <span className="timeline-title">{event.title}</span>
                {/* only if the event is selected, we will show the details */}
                {isActive && <TimelineDetails event={event} />}
            </div>
        </div>
    );
}

export default TimelineEvent;
