import { useEffect, useState } from "react";
import { fetchEvents } from "../services/api";

function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadEvents() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchEvents();

        if (!Array.isArray(data)) {
          throw new Error("Invalid event data received from the API.");
        }

        if (isActive) {
          setEvents(data);
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Unable to load events.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadEvents();

    return () => {
      isActive = false;
    };
  }, [retryCount]);

  function retry() {
    setRetryCount((count) => count + 1);
  }

  return { events, loading, error, retry };
}

export default useEvents;