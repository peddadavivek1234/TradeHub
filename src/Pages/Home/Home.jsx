import React from 'react'
import TradingViewChart from "../../Components/TradingViewChart/TradingViewChart";
import  { useEffect, useState } from "react";
import { getQuote } from "../../services/stockService";
import './Home.css'

const Home = () => {

 const [topGainers, setTopGainers] = useState([]);
 const [topLosers, setTopLosers] = useState([]);

  const stockSymbols = [
    "AAPL",
    "MSFT",
    "NVDA",
    "TSLA",
    "GOOGL",
    "META",
    "AMZN",
    "NFLX",
    "AMD",
    "INTC",
  ];

  // 👇 ADD THIS CODE HERE

  useEffect(() => {
    loadTopGainers();
  }, []);

const loadTopGainers = async () => {
  try {
    const stocks = await Promise.all(
      stockSymbols.map(async (symbol) => {
        const quote = await getQuote(symbol);

        return {
          symbol,
          price: quote.c,
          change: quote.d,
          percent: quote.dp,
        };
      })
    );

    // Top Gainers
    const gainers = stocks
      .filter((stock) => stock.percent > 0)
      .sort((a, b) => b.percent - a.percent)
      .slice(0, 5);

    // Top Losers
    const losers = stocks
      .filter((stock) => stock.percent < 0)
      .sort((a, b) => a.percent - b.percent)
      .slice(0, 5);

    setTopGainers(gainers);
    setTopLosers(losers);

  } catch (err) {
    console.log(err);
  }
};
  

  return (
    <div>
      {/* ================= Dashboard Header ================= */}

<div className="dashboard-header">

  <div className="dashboard-left">
    <h1>📈 TradeHub Dashboard</h1>
    <p>
      Welcome back! Track the latest market trends and manage your investments.
    </p>
  </div>

  <div className="dashboard-right">

    <div className="status-card">
      <span className="status-title">Market Status</span>

      <div className="market-open">
        🟢 OPEN
      </div>
    </div>

    <div className="status-card">
      <span className="status-title">Last Updated</span>

      <div className="market-time">
        {new Date().toLocaleTimeString()}
      </div>
    </div>

  </div>

</div>
{/* ================= Live Market Status ================= */}

<h2 className="section-title">📊 Live Market Status</h2>

<div className="market-status-grid">

  <div className="market-card positive">
    <div className="market-icon">🇮🇳</div>

    <h3>NIFTY 50</h3>

    <h2>25,240.30</h2>

    <p className="gain">▲ +168.35 (0.67%)</p>
  </div>

  <div className="market-card positive">
    <div className="market-icon">🏛️</div>

    <h3>SENSEX</h3>

    <h2>82,720.28</h2>

    <p className="gain">▲ +540.10 (0.65%)</p>
  </div>

  <div className="market-card negative">
    <div className="market-icon">🇺🇸</div>

    <h3>NASDAQ</h3>

    <h2>22,130.58</h2>

    <p className="loss">▼ -35.28 (-0.15%)</p>
  </div>

  <div className="market-card positive">
    <div className="market-icon">💰</div>

    <h3>BTC/USD</h3>

    <h2>$106,540</h2>

    <p className="gain">▲ +2.18%</p>
  </div>

</div>
{/* ================= SENSEX Chart ================= */}

<section className="chart-section">

    <div className="chart-card">

        <div className="chart-header">
            <h2>📊 SENSEX Live Chart</h2>
            <span>Bombay Stock Exchange</span>
        </div>

        <TradingViewChart
            symbol="BSE:SENSEX"
            theme="dark"
            interval="D"
            height={550}
        />

    </div>

</section>
{/* ================= Market Charts ================= */}

<h2 className="section-title">📈 Indian Market Charts</h2>

<div className="market-chart-grid">

    <div className="chart-card">

        <div className="chart-header">
            <h2>NIFTY 50</h2>
            <span>NSE</span>
        </div>

        <TradingViewChart
            symbol="NSE:NIFTY"
            theme="dark"
            interval="D"
            height={500}
        />

    </div>

    <div className="chart-card">

        <div className="chart-header">
            <h2>SENSEX</h2>
            <span>BSE</span>
        </div>

        <TradingViewChart
            symbol="BSE:SENSEX"
            theme="dark"
            interval="D"
            height={500}
        />

    </div>

</div>
{/* ================= Global Market Charts ================= */}

<h2 className="section-title">🌍 Global Market Charts</h2>

<div className="global-chart-grid">

    {/* NASDAQ */}

    <div className="chart-card">

        <div className="chart-header">

            <h2>🇺🇸 NASDAQ</h2>

            <span>US Market</span>

        </div>

        <TradingViewChart
            symbol="NASDAQ:QQQ"
            theme="dark"
            interval="D"
            height={500}
        />

    </div>

    {/* Bitcoin */}

    <div className="chart-card">

        <div className="chart-header">

            <h2>₿ Bitcoin</h2>

            <span>BTC / USD</span>

        </div>

        <TradingViewChart
            symbol="BINANCE:BTCUSDT"
            theme="dark"
            interval="D"
            height={500}
        />

    </div>

</div>
{/* ================= Market Summary ================= */}

<h2 className="section-title">
    📊 Market Summary
</h2>

<div className="summary-grid">

    <div className="summary-card">

        <div className="summary-icon">
            📈
        </div>

        <h3>Total Market Cap</h3>

        <h1>$118.25T</h1>

        <p className="positive">
            ▲ +1.52%
        </p>

    </div>

    <div className="summary-card">

        <div className="summary-icon">
            💹
        </div>

        <h3>Total Volume</h3>

        <h1>8.46B</h1>

        <p className="positive">
            ▲ +3.10%
        </p>

    </div>

    <div className="summary-card">

        <div className="summary-icon">
            💰
        </div>

        <h3>Active Stocks</h3>

        <h1>5,432</h1>

        <p className="positive">
            ▲ +210 Today
        </p>

    </div>

    <div className="summary-card">

        <div className="summary-icon">
            🚀
        </div>

        <h3>Top Gainer</h3>

        <h1>NVDA</h1>

        <p className="positive">
            +6.84%
        </p>

    </div>

    <div className="summary-card">

        <div className="summary-icon">
            📉
        </div>

        <h3>Top Loser</h3>

        <h1>TSLA</h1>

        <p className="negative">
            -3.18%
        </p>

    </div>

    <div className="summary-card">

        <div className="summary-icon">
            📰
        </div>

        <h3>Market Sentiment</h3>

        <h1>Bullish</h1>

        <p className="positive">
            72% Positive
        </p>

    </div>

</div>
{/* ================= Top Gainers ================= */}

<h2 className="section-title">
    🚀 Top Gainers
</h2>

<div className="gainers-grid">

    {topGainers.map((stock) => (

        <div
            className="gainer-card"
            key={stock.symbol}
        >

            <div className="gainer-header">

                <h2>{stock.symbol}</h2>

                <span>📈</span>

            </div>

            <h1>
                ${stock.price?.toFixed(2)}
            </h1>

            <p className="positive">

                ▲ {stock.percent?.toFixed(2)}%

            </p>

            <small>

                Change: ${stock.change?.toFixed(2)}

            </small>

        </div>

    ))}

</div>
{/* ================= Top Losers ================= */}

<h2 className="section-title">
    📉 Top Losers
</h2>

<div className="losers-grid">

    {topLosers.map((stock) => (

        <div
            className="loser-card"
            key={stock.symbol}
        >

            <div className="loser-header">

                <h2>{stock.symbol}</h2>

                <span>📉</span>

            </div>

            <h1>
                ${stock.price?.toFixed(2)}
            </h1>

            <p className="negative">

                ▼ {stock.percent?.toFixed(2)}%

            </p>

            <small>

                Change: ${stock.change?.toFixed(2)}

            </small>

        </div>

    ))}

</div>
    </div>
  )
}

export default Home
