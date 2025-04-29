import React, { useState } from "react";
import { historyEvents } from "../data/history";
import "./TimelinePage.css";

function TimelinePage() {
    const [selected, setSelected] = useState(null);

    return (
        <main className="timeline-page">
            <h2 className="timeline-main-title">Japanese History Timeline</h2>
            <p className="timeline-instructions">Click an event to reveal more details about it.</p>

            <div className="timeline-container">
                {/* timeline events are imported from history.js */}

                {historyEvents.map((event, index) => (

                    <div
                        key={index}

                        className={`timeline-event${selected === index ? " active" : ""}`}
                        onClick={() => setSelected(selected === index ? null : index)}
                    >
                        {/* for each event, they will have class timeline-event, however if you clicked on it, it will set its selected
                        to its index which will then add the class active, if it has already been selected and is selected again then
                        we make it unselected */}
                        <div className="timeline-dot" />
                        <div className="timeline-content">
                            <span className="timeline-year">{event.year}</span>
                            <span className="timeline-title">{event.title}</span>
                            {/* only if the event is selected, we will show the details */}
                            {selected === index && (
                                <div className="timeline-details">
                                    <span className="timeline-short">{event.description}</span>
                                    {event.image && (
                                        <img src={event.image} alt={event.title} className="timeline-img" />
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default TimelinePage;
