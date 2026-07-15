import React, { useEffect, useRef } from "react";

const TradingViewChart = ({
  symbol = "NSE:NIFTY",
  theme = "dark",
  interval = "D",
  height = 500,
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous widget
    containerRef.current.innerHTML = "";

    // Wrapper required by TradingView
    const widgetContainer = document.createElement("div");
    widgetContainer.className = "tradingview-widget-container";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";

    const copyright = document.createElement("div");
    copyright.className = "tradingview-widget-copyright";
    copyright.innerHTML =
      '<a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer"><span style="color:#3b82f6;">Charts by TradingView</span></a>';

    widgetContainer.appendChild(widget);
    widgetContainer.appendChild(copyright);

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";

    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: symbol,
      interval: interval,
      timezone: "Asia/Kolkata",
      theme: theme,
      style: "1",
      locale: "en",
      enable_publishing: false,
      allow_symbol_change: true,
      save_image: true,
      calendar: false,
      hide_side_toolbar: false,
      withdateranges: true,
      studies: [],
      support_host: "https://www.tradingview.com",
    });

    widgetContainer.appendChild(script);
    containerRef.current.appendChild(widgetContainer);
  }, [symbol, theme, interval]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: `${height}px`,
      }}
    />
  );
};

export default TradingViewChart;