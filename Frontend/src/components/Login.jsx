import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppContext from "../Context/Context";

const Login = () => {
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username, password);
      navigate("/");
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Wrong username or password");
      } else {
        setError("Login failed, please try again");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="center-container">
        <form className="pt-5" style={{ maxWidth: "400px", margin: "0 auto" }} onSubmit={handleSubmit}>
          <h2 className="mb-4">Login</h2>

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Logging in..." : "Login"}

          </button>
          <p className="mt-3 text-center">
                                  New here? <Link to="/register">Create an account</Link>
                                </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
