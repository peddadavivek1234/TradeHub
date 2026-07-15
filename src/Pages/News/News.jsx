import React, { useEffect, useState } from "react";
import "./News.css";
import { getMarketNews } from "../../services/stockService";

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNews = async () => {
    try {
      const data = await getMarketNews();
      setNews(data);
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  if (loading) {
    return (
      <div className="news-page">
        <h2>Loading Market News...</h2>
      </div>
    );
  }

  return (
    <div className="news-page">
      <div className="news-header">
        <h1>📰 Latest Market News</h1>
        <p>Stay updated with the latest financial and stock market news.</p>
      </div>

      <div className="news-grid">
        {news.map((item) => (
          <div className="news-card" key={item.id}>
            <img
              src={item.image || "https://via.placeholder.com/400x220"}
              alt={item.headline}
              className="news-image"
            />

            <div className="news-content">
              <h2>{item.headline}</h2>

              <p className="news-summary">
                {item.summary
                  ? item.summary.substring(0, 140) + "..."
                  : "No summary available."}
              </p>

              <div className="news-footer">
                <span>{item.source}</span>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read More →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;