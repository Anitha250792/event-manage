import React from "react";
import { useParams } from "react-router-dom";

export default function EventDetails() {
  const { eventId } = useParams();
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Event Details: {eventId}</h1>
      <p className="text-gray-600">Here you can fetch and display full details of the event.</p>
    </div>
  );
}
