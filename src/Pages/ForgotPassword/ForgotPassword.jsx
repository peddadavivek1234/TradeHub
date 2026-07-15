import "./ForgotPassword.css";
import { Link } from "react-router-dom";

function ForgotPassword() {
  return (
    <div className="forgot-page">
      <div className="forgot-card">

        <h1>Forgot Password</h1>

        <p>
          Enter your registered email address to reset your password.
        </p>

        <form>
          <input
            type="email"
            placeholder="Enter Email Address"
          />

          <button type="submit">
            Send Reset Link
          </button>
        </form>

        <p className="backtologin">
          <Link to="/Login">Back to Login</Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;