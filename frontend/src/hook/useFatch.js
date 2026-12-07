
import { useEffect, useState } from "react";

export const useFatch = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const getData = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(url, {
          credentials: "include",
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`);
        }

        const result = await res.json();
        setData(result);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message || "Something went wrong");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getData();

    return () => controller.abort();
  }, [url]);

  return { data, error, loading };
};
