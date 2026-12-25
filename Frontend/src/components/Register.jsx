import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../axios";
import AppContext from "../Context/Context";

const Register = () => {
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    // Check in the browser first, so we don't bother the server
    if (password !== confirmPassword) {
      setError("The two passwords are not the same");
      return;
    }

    setLoading(true);
    try {
      // 1. Create the account (backend saves it with ROLE_USER)
      await axios.post("/auth/register", { username, password });
      // 2. Log in straight away, so the customer doesn't type it twice
      await login(username, password);
      navigate("/");
    } catch (err) {
      if (err.response?.status === 400) {
        setError("That username is taken, or the details are too short");
      } else {
        setError("Sign up failed, please try again");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="center-container">
        <form className="pt-5" style={{ maxWidth: "400px", margin: "0 auto" }} onSubmit={handleSubmit}>
          <h2 className="mb-4">Create account</h2>

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              minLength={3}
              maxLength={30}
              required
            />
            <div className="form-text">3 to 30 characters</div>
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={6}
              required
            />
            <div className="form-text">At least 6 characters</div>
          </div>

          <div className="mb-3">
            <label className="form-label">Confirm password</label>
            <input
              type="password"
              className="form-control"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>

          <p className="mt-3 text-center">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
