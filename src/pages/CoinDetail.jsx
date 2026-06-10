import { useNavigate, useParams } from "react-router-dom";

import { useEffect, useState } from "react";
import { fetchCoinData } from "../api/coinGecko";

function CoinDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [coin, setCoin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadCoinData = async (id) => {
    try {
      const data = await fetchCoinData(id);
      setCoin(data);
    } catch (err) {
      console.error("Error fetching crypto: ", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCoinData(id);
  }, [id]);
  if (!coin) {
    return (
      <div className="app">
        <div className="no-results">
          <p>Coin Not Found</p>
          <button onClick={() => navigate("/")}> Go Back</button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading Crypto Data....</p>
      </div>
    );
  }
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <h1>🚀 Crypto Tracker</h1>I
          <p>Real-time cryptocurrency prices and market data</p>
        </div>
        <div className="search-section">
          <input
            type="text"
            value={searchQuery}
            placeholder="Search Cryptos..."
            className="search-input"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
    </header>
  );
}

export default CoinDetail;
