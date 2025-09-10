import React, { useState } from "react";
import EventCard from "../components/EventCard.jsx";

const dummyEvents = [
  { id: 1, name: "React Conference", date: "2025-10-01", location: "Online", registered: false },
  { id: 2, name: "JS Meetup", date: "2025-10-15", location: "New York", registered: false },
  { id: 3, name: "Hackathon", date: "2025-11-05", location: "San Francisco", registered: false },
];

export default function Home() {
  const [events, setEvents] = useState(dummyEvents);

  const handleRegister = (id) => {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === id ? { ...ev, registered: true } : ev
      )
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Upcoming Events</h1>
      {events.map((event) => (
        <EventCard key={event.id} event={event} onRegister={handleRegister} />
      ))}
    </div>
  );
}
