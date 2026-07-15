import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import useStocks from "../../hooks/useStocks";

const Navbar = () => {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const { stocks, loading } = useStocks(search);

  const handleSelect = (stock) => {
    setSearch("");
    navigate(`/stock/${stock.symbol}`);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link to="/" className="logo">
        TradeHub
      </Link>

      {/* Search */}
      <div className="search-container">

        <input
          type="text"
          className="search"
          placeholder="Search Stocks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search.length > 0 && (
          <div className="search-results">

            {loading ? (
              <div className="search-item">
                Loading...
              </div>
            ) : stocks.length > 0 ? (
              stocks.slice(0, 10).map((stock) => (
                <div
                  key={stock.symbol}
                  className="search-item"
                  onClick={() => handleSelect(stock)}
                >
                  <strong>{stock.symbol}</strong>

                  <p>{stock.description}</p>

                  <span>{stock.exchange}</span>
                </div>
              ))
            ) : (
              <div className="search-item">
                No Stocks Found
              </div>
            )}

          </div>
        )}

      </div>

      {/* Navigation */}
      <ul className="nav-links">

        <li>
          <Link to="/Market">Market</Link>
        </li>

        <li>
          <Link to="/WatchList">WatchList</Link>
        </li>

        <li>
          <Link to="/Portfolio">Portfolio</Link>
        </li>

        <li>
          <Link to="/News">News</Link>
        </li>

        <li>
          <Link to="/Screneer">Screneer</Link>
        </li>

        <li>
          <Link to="/Login">Login / Signup</Link>
        </li>

      </ul>

    </nav>
  );
};

export default Navbar;