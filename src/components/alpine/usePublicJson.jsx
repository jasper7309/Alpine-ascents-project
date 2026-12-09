import { useEffect, useState } from "react";

// Fetch one public JSON file and keep loading and error states together.
export function usePublicJson(fileName) {
  const [result, setResult] = useState({ data: null, loading: true, error: false });
  const fileUrl = `/data/${fileName}`;

  useEffect(() => {
    const controller = new AbortController();
    setResult({ data: null, loading: true, error: false });

    fetch(fileUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("The guide could not be loaded.");
        return response.json();
      })
      .then((data) => setResult({ data, loading: false, error: false }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setResult({ data: null, loading: false, error: true });
        }
      });

    return () => controller.abort();
  }, [fileUrl]);

  return result;
}