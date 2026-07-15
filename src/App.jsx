import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar";
import Sidebar from "./Components/Sidebar/Sidebar";

// Pages
import Home from "./Pages/Home/Home";
import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import ForgotPassword from "./Pages/ForgotPassword/ForgotPassword";
import Market from "./Pages/Market/Market";
import News from "./Pages/News/News";
import Portfolio from "./Pages/Portfolio/Portfolio";
import WatchList from "./Pages/WatchList/WatchList";
import Screnner from "./Pages/Screneer/Screnner";
import StockDetails from "./Pages/StockDetails/StockDetails";

// Main Layout (Navbar + Sidebar)
function MainLayout() {
  return (
    <>
      <Navbar />

      <div className="app-layout">
        <Sidebar />

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Market" element={<Market />} />
            <Route path="/News" element={<News />} />
            <Route path="/Portfolio" element={<Portfolio />} />
            <Route path="/WatchList" element={<WatchList />} />
            <Route path="/Screneer" element={<Screnner />} />

            {/* Stock Details Page */}
            <Route path="/stock/:symbol" element={<StockDetails />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication Pages */}
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />

        {/* Main Application */}
        <Route path="/*" element={<MainLayout />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;