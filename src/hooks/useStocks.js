import { useState, useEffect } from "react";

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;

const useStocks = (query) => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setStocks([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);

      try {
        const response = await fetch(
          `https://finnhub.io/api/v1/search?q=${encodeURIComponent(
            query
          )}&token=${API_KEY}`
        );

        const data = await response.json();

        if (data.result) {
          setStocks(data.result);
        } else {
          setStocks([]);
        }
      } catch (error) {
        console.error(error);
        setStocks([]);
      }

      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  return { stocks, loading };
};

export default useStocks;