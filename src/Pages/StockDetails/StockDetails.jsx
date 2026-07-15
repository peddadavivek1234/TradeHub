import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import TradingViewChart from "../../Components/TradingViewChart/TradingViewChart";
import "./StockDetails.css";

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;

const StockDetails = () => {

    const { symbol } = useParams();

    const [profile, setProfile] = useState(null);
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchStock = async () => {

            try{

                const profileRes = await fetch(
                    `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${API_KEY}`
                );

                const quoteRes = await fetch(
                    `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
                );

                const profileData = await profileRes.json();
                const quoteData = await quoteRes.json();

                setProfile(profileData);
                setQuote(quoteData);

            }
            catch(error){
                console.log(error);
            }

            setLoading(false);

        };

        fetchStock();

    },[symbol]);

    if(loading){
        return <h1 className="loading">Loading...</h1>;
    }

    return(

        <div className="stock-details">

            <div className="stock-header">

                <img
                    src={profile.logo}
                    alt={profile.name}
                    className="company-logo"
                />

                <div>

                    <h1>{profile.name}</h1>

                    <h3>{symbol}</h3>

                    <p>{profile.exchange}</p>

                </div>

            </div>

            <div className="price-grid">

                <div className="card">
                    <h4>Current Price</h4>
                    <h2>${quote.c}</h2>
                </div>

                <div className="card">
                    <h4>Open</h4>
                    <h2>${quote.o}</h2>
                </div>

                <div className="card">
                    <h4>High</h4>
                    <h2>${quote.h}</h2>
                </div>

                <div className="card">
                    <h4>Low</h4>
                    <h2>${quote.l}</h2>
                </div>

                <div className="card">
                    <h4>Previous Close</h4>
                    <h2>${quote.pc}</h2>
                </div>

            </div>

            <div className="chart">

                <TradingViewChart symbol={symbol} />

            </div>

            <div className="company-info">

                <h2>Company Information</h2>

                <table>

                    <tbody>

                        <tr>
                            <td>Industry</td>
                            <td>{profile.finnhubIndustry}</td>
                        </tr>

                        <tr>
                            <td>Country</td>
                            <td>{profile.country}</td>
                        </tr>

                        <tr>
                            <td>IPO</td>
                            <td>{profile.ipo}</td>
                        </tr>

                        <tr>
                            <td>Market Cap</td>
                            <td>{profile.marketCapitalization} Billion</td>
                        </tr>

                        <tr>
                            <td>Website</td>
                            <td>
                                <a
                                    href={profile.weburl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {profile.weburl}
                                </a>
                            </td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

    );

};

export default StockDetails;