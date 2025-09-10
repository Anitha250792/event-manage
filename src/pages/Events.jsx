import React from "react";
import useFetchEvents from "../hooks/useFetchEvents";
import EventList from "../components/EventList";

const Events = () => {
  const { events, loading } = useFetchEvents();

  if (loading) return <p className="text-center mt-10">Loading events...</p>;

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold text-center mb-6">Upcoming Events</h2>
      <EventList events={events} />
    </div>
  );
};

export default Events;
