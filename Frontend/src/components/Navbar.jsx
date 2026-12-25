import React, { useContext, useEffect, useState } from "react";
import AppContext from "../Context/Context";
import { useLocation, useNavigate, Link } from "react-router-dom";
import api from "../axios";

const Navbar = ({ selectedCategory, onSelectCategory }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
    const { auth, isAdmin, logout } = useContext(AppContext);

    const handleLogout = () => {
      logout();
      navigate("/");
    };

  const getInitialTheme = () => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? storedTheme : "light-theme";
  };

  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await api.get("/products");
      setSearchResults(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = async (value) => {
    setInput(value);
    if (value.length >= 1) {
      setShowSearchResults(true);
      try {
        const response = await api.get("/products/search", {
          params: { keyword: value },
        });
        setSearchResults(response.data);
        setNoResults(response.data.length === 0);
      } catch (error) {
        console.error("Error searching:", error);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  // ✅ KEY FIX: After selecting category, navigate to Home
  const handleCategorySelect = (category) => {
    onSelectCategory(category);
    navigate("/#catalog");
  };

  const handleLogoClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    window.scrollTo(0, 0);
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const categories = ["Casual", "Sports", "Running", "Basketball", "Limited Edition"];

  return (
    <>
      <header className={pathname === "/" ? "sh-header" : undefined}>
        <nav className="navbar navbar-expand-lg fixed-top">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/" onClick={handleLogoClick}>SneakerHood</Link>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                        <li className="nav-item">
                                          <Link className="nav-link active" aria-current="page" to="/">
                                            Home
                                          </Link>
                                        </li>

                                        {isAdmin && (
                                          <li className="nav-item">
                                            <Link className="nav-link" to="/add_product">
                                              Add Product
                                            </Link>
                                          </li>
                                         )}
                                          {auth && (
                                            <li className="nav-item">
                                              <Link className="nav-link" to="/orders">
                                                My Orders
                                              </Link>
                                            </li>
                                          )}




                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    onClick={(e) => e.preventDefault()}
                  >
                    {selectedCategory ? selectedCategory : "All"}
                  </a>

                  <ul className="dropdown-menu">
                    <li>
                      <button
                        type="button"
                        className="dropdown-item"
                        onClick={() => handleCategorySelect("")}
                      >
                        All
                      </button>
                    </li>

                    <li>
                      <hr className="dropdown-divider" />
                    </li>

                    {categories.map((category) => (
                      <li key={category}>
                        <button
                          type="button"
                          className="dropdown-item"
                          onClick={() => handleCategorySelect(category)}
                        >
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
                              {auth ? (
                                <div className="d-flex align-items-center me-2">
                                  <span className="nav-link">Hi, {auth.username}</span>
                                  <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>
                                    Logout
                                  </button>
                                </div>
                                                           ) : (
                                                             <div className="d-flex align-items-center me-2">
                                                               <Link className="nav-link me-2" to="/login">
                                                                 Login
                                                               </Link>
                                                               <Link className="btn btn-primary btn-sm" to="/register">
                                                                 Sign up
                                                               </Link>
                                                             </div>
                                                           )}
              <button className="theme-btn" onClick={toggleTheme} aria-label="Toggle color theme">
                {theme === "dark-theme" ? (
                  <i className="bi bi-moon-fill"></i>
                ) : (
                  <i className="bi bi-sun-fill"></i>
                )}
              </button>

              <div className="d-flex align-items-center cart">
                <Link to="/cart" className="nav-link text-dark">
                  <i className="bi bi-cart me-2" style={{ display: "flex", alignItems: "center" }}>
                    Cart
                  </i>
                </Link>

                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                  value={input}
                  onChange={(e) => handleChange(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />

                {showSearchResults && (
                  <ul className="list-group">
                    {searchResults.length > 0 ? (
                      searchResults.map((result) => (
                        <li key={result.id} className="list-group-item">
                          <Link to={`/product/${result.id}`} className="search-result-link">
                            <span>{result.name}</span>
                          </Link>
                        </li>
                      ))
                    ) : (
                      noResults && <p className="no-results-message">No Product with such Name</p>
                    )}
                  </ul>
                )}

                <div />
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
