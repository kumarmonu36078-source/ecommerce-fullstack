
import { useState } from "react";

const usePost = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const postData = async (formData) => {
    setLoading(true);
    setData(null);
    setError(null);

    try {
      const res = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(result.message || "Request failed");
      }

      setData(result);
      return result;

    } catch (err) {
      setError(err.message || "Something went wrong");
      throw err;

    } finally {
      setLoading(false);
    }
  };

  return { data, error, loading, postData };
};

export default usePost;
