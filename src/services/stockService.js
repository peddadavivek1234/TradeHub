const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;
const BASE_URL = "https://finnhub.io/api/v1";

/**
 * Get Live Quote
 */
export const getQuote = async (symbol) => {
  try {
    const response = await fetch(
      `${BASE_URL}/quote?symbol=${symbol}&token=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch quote");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return {
      c: 0,
      d: 0,
      dp: 0,
      h: 0,
      l: 0,
      o: 0,
      pc: 0,
      v: 0,
    };
  }
};

/**
 * Company Profile
 */
export const getCompanyProfile = async (symbol) => {
  try {
    const response = await fetch(
      `${BASE_URL}/stock/profile2?symbol=${symbol}&token=${API_KEY}`
    );

    return await response.json();
  } catch (error) {
    console.error(error);
    return {};
  }
};

/**
 * Search Stocks
 */
export const searchStocks = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search?q=${query}&token=${API_KEY}`
    );

    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

/**
 * Market News
 */
export const getMarketNews = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/news?category=general&token=${API_KEY}`
    );

    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};