import React, { useEffect, useState } from "react";
import "./Market.css";
import { getQuote } from "../../services/stockService";

const stockList = [
  { symbol: "AAPL", name: "Apple", logo: "🍎" },
  { symbol: "MSFT", name: "Microsoft", logo: "🪟" },
  { symbol: "GOOGL", name: "Google", logo: "🔍" },
  { symbol: "AMZN", name: "Amazon", logo: "📦" },
  { symbol: "TSLA", name: "Tesla", logo: "🚗" },
  { symbol: "NVDA", name: "NVIDIA", logo: "🟢" },
  { symbol: "META", name: "Meta", logo: "🌐" },
  { symbol: "NFLX", name: "Netflix", logo: "🎬" },
];

const Market = () => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMarketData = async () => {
    try {
      const marketData = await Promise.all(
        stockList.map(async (stock) => {
          const quote = await getQuote(stock.symbol);

          return {
            ...stock,
            ...quote,
          };
        })
      );

      setStocks(marketData);
    } catch (error) {
      console.error("Error loading market data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMarketData();

    // Refresh every 30 seconds
    const interval = setInterval(loadMarketData, 30000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="market-page">
        <h2 style={{ color: "white" }}>Loading Market Data...</h2>
      </div>
    );
  }

  return (
    <div className="market-page">
      {/* Header */}

      <div className="market-header">
        <div>
          <h1 className="market-title">📈 Live Stock Market</h1>
          <p className="market-subtitle">
            Track real-time stock prices and market movements
          </p>
        </div>

        <button className="refresh-btn" onClick={loadMarketData}>
          🔄 Refresh
        </button>
      </div>

      {/* Stock Cards */}

      <div className="stock-grid">
        {stocks.map((stock) => (
          <div className="stock-card" key={stock.symbol}>
            {/* Logo */}

            <div className="stock-logo">
              {stock.logo}
            </div>

            {/* Company */}

            <div className="stock-name">
              {stock.name}
            </div>

            <div className="stock-symbol">
              {stock.symbol}
            </div>

            {/* Price */}

            <div className="stock-price">
              ${stock.c?.toFixed(2)}
            </div>

            {/* Change */}

            <div
              className={`change ${
                stock.dp >= 0 ? "up" : "down"
              }`}
            >
              {stock.dp >= 0 ? "▲" : "▼"}{" "}
              {stock.dp?.toFixed(2)}%
            </div>

            {/* Dummy Chart Area */}

            <div className="sparkline"></div>

            {/* Information */}

            <div className="stock-info">
              <div>
                <small>Open</small>
                <span>${stock.o?.toFixed(2)}</span>
              </div>

              <div>
                <small>High</small>
                <span>${stock.h?.toFixed(2)}</span>
              </div>

              <div>
                <small>Low</small>
                <span>${stock.l?.toFixed(2)}</span>
              </div>

              <div>
                <small>Prev Close</small>
                <span>${stock.pc?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Market;