import { useEffect, useState } from "react";
import axios from "axios";

const useFetchEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://mockapi.io/events") // Replace with your API
      .then(res => setEvents(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return { events, loading };
};

export default useFetchEvents;
