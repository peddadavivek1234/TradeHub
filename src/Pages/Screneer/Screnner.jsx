import React, { useState } from "react";
import "./Screnner.css";
import {
  searchStocks,
  getCompanyProfile,
  getQuote,
} from "../../services/stockService";

const Screnner = () => {
  const [search, setSearch] = useState("");
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!search.trim()) return;

    setLoading(true);

    try {
      const result = await searchStocks(search);

      const data = await Promise.all(
        result.slice(0, 20).map(async (item) => {
          try {
            const profile = await getCompanyProfile(item.symbol);
            const quote = await getQuote(item.symbol);

            return {
              ...item,
              profile,
              quote,
            };
          } catch {
            return {
              ...item,
              profile: {},
              quote: {},
            };
          }
        })
      );

      setStocks(data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="screener-page">
      <h1>🔍 Stock Screener</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search company (Apple, Tesla, Microsoft...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <h2>Loading...</h2>}

      <div className="company-grid">
        {stocks.map((stock) => (
          <div className="company-card" key={stock.symbol}>
            <img
              src={
                stock.profile.logo ||
                "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg"
              }
              alt={stock.description}
            />

            <h2>{stock.description}</h2>

            <h3>{stock.symbol}</h3>

            <p>
              <strong>Exchange:</strong> {stock.exchange}
            </p>

            <p>
              <strong>Country:</strong> {stock.profile.country}
            </p>

            <p>
              <strong>Industry:</strong> {stock.profile.finnhubIndustry}
            </p>

            <p>
              <strong>Current Price:</strong> $
              {stock.quote.c ? stock.quote.c.toFixed(2) : "-"}
            </p>

            <p
              className={
                stock.quote.dp >= 0 ? "positive" : "negative"
              }
            >
              {stock.quote.dp >= 0 ? "▲" : "▼"}{" "}
              {stock.quote.dp
                ? stock.quote.dp.toFixed(2)
                : "0"}
              %
            </p>

            <a
              href={stock.profile.weburl}
              target="_blank"
              rel="noreferrer"
            >
              Visit Website
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Screnner;