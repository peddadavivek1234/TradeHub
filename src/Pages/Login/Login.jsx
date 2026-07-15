import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "" || password === "") {
      alert("Please fill all fields");
      return;
    }

    // Demo Login
    localStorage.setItem("isLoggedIn", true);
    localStorage.setItem("userEmail", email);

    alert("Login Successful");

    navigate("/");
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-left">

          <h1>TradeHub</h1>

          <p>
            Track Stocks.<br />
            Build Portfolio.<br />
            Trade Smarter.
          </p>

          <img
            src="/src/assets/hero.png"
            alt="Trading"
          />

        </div>

        <div className="login-right">

          <h2>Welcome Back</h2>

          <p>Login to your account</p>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />

            <button type="submit">
              Login
            </button>

          </form>

          <div className="extra-links">

            <Link to="/ForgotPassword">Forgot Password?</Link>

            <p>
              Don't have an account?
              <Link to="/Signup"> Sign Up</Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;