import React from "react";

export default function EventCard({ event, onRegister }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-md mb-6">
      <h2 className="text-xl font-bold mb-2">{event.name}</h2>
      <p className="text-gray-600 mb-1">Date: {event.date}</p>
      <p className="text-gray-600 mb-3">Location: {event.location}</p>
      {!event.registered && (
        <button
          onClick={() => onRegister(event.id)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Register
        </button>
      )}
      {event.registered && (
        <span className="text-green-600 font-semibold">Registered</span>
      )}
    </div>
  );
}

EventCard.defaultProps = {
  event: {
    name: "Unnamed Event",
    date: "TBD",
    location: "TBD",
    registered: false,
  },
};
