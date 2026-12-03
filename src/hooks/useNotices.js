
import { useEffect, useState } from "react";
import { fetchNotices } from "../services/api";

function useNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadNotices() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchNotices();

        if (!Array.isArray(data)) {
          throw new Error("Invalid notice data received from the API.");
        }

        if (isActive) {
          setNotices(data);
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Unable to load notices.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadNotices();

    return () => {
      isActive = false;
    };
  }, [retryCount]);

  function retry() {
    setRetryCount((count) => count + 1);
  }

  return {
    notices,
    loading,
    error,
    retry,
  };
}

export default useNotices;
