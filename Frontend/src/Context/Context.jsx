import axios from "../axios";
import { useState, useEffect, createContext, useCallback, useRef } from "react";

const AppContext = createContext({
  data: [],
  isError: "",
  isLoading: true,
  cart: [],
  totalPages: 0,
  pageNumber: 0,
  pageSize: 8,
  addToCart: (product) => { },
  removeFromCart: (productId) => { },
  refreshData: (page, size) => { },
  clearCart: () => { },
    auth: null,
    isAdmin: false,
    login: async (username, password) => { },
    logout: () => { },
});

export const AppProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [isError, setIsError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);

  // Pagination state
  const [totalPages, setTotalPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(0);
  const [pageSize, setPageSize] = useState(8);
  const latestProductRequest = useRef(0);
    // Login state: { token, username, roles } or null when logged out
    const [auth, setAuth] = useState(JSON.parse(localStorage.getItem("auth")) || null);
    const isAdmin = auth?.roles?.includes("ROLE_ADMIN") ?? false;

    const login = async (username, password) => {
      const response = await axios.post("/auth/login", { username, password });
      localStorage.setItem("auth", JSON.stringify(response.data));
      setAuth(response.data);
    };

    const logout = () => {
      localStorage.removeItem("auth");
      setAuth(null);
    };

  const addToCart = (product) => {
    const existingProductIndex = cart.findIndex((item) => item.id === product.id);
    if (existingProductIndex !== -1) {
      const updatedCart = cart.map((item, index) =>
        index === existingProductIndex ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      const updatedCart = [...cart, { ...product, quantity: 1 }];
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }
  };

  const removeFromCart = (productId) => {
    const updatedCart = cart.filter((item) => item.id !== productId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // ✅ Pagination-aware refreshData
  const refreshData = useCallback(async (page = 0, size = 8, category = "") => {
    const requestId = ++latestProductRequest.current;
    setIsLoading(true);
    try {
      setIsError("");

      const selectedCategory = category?.trim();
      const endpoint = selectedCategory
        ? `/products/category/${encodeURIComponent(selectedCategory)}`
        : "/products/page";
      const response = await axios.get(endpoint, { params: { page, size } });
      if (requestId !== latestProductRequest.current) return;

      setData(response.data.content);
      setTotalPages(response.data.totalPages);
      setPageNumber(response.data.number);
      setPageSize(response.data.size);
    } catch (error) {
      if (requestId !== latestProductRequest.current) return;
      setIsError(error.message);
      setData([]);
      setTotalPages(0);
    } finally {
      if (requestId === latestProductRequest.current) setIsLoading(false);
    }
  }, []);

  const updateQuantity = (productId, quantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };
  const clearCart = () => {
    setCart([]);
    localStorage.setItem("cart", JSON.stringify([]));
  };

  // First load (page 0)
  useEffect(() => {
    refreshData(0, 8);
  }, [refreshData]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <AppContext.Provider
      value={{
        data,
        isError,
        isLoading,
        cart,
        totalPages,
        pageNumber,
        pageSize,
        addToCart,
        removeFromCart,
        refreshData,
        clearCart,
                updateQuantity,
                auth,
                isAdmin,
                login,
                logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
