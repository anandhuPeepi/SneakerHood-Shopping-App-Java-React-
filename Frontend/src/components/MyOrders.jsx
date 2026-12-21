import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppContext from "../Context/Context";
import axios from "../axios";
import "./MyOrders.css";

const MyOrders = () => {
  const { auth } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    axios
      .get("/orders/my")
      .then((response) => setOrders(response.data))
      .catch(() => setError("Could not load your orders, please try again"))
      .finally(() => setLoading(false));
  }, [auth]);

  if (!auth) {
    return (
      <div className="container pt-5">
        <div className="my-orders">
          <h2 className="mb-3">My orders</h2>
          <p>
            Please <Link to="/login">log in</Link> to see your orders.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container pt-5">
      <div className="my-orders">
        <h2 className="mb-4">My orders</h2>

        {loading && <p>Loading...</p>}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !error && orders.length === 0 && (
          <p>
            You have no orders yet. <Link to="/">Go shopping</Link>
          </p>
        )}

        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <strong>Order #{order.id}</strong>
            <span className="order-date">
              {new Date(order.createdAt).toLocaleString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              })}
            </span>
            </div>
            <ul className="order-items">
              {order.items.map((item) => (
                <li key={item.id} className="order-item">
                  <span>
                    {item.quantity} × {item.productName}
                  </span>
                  <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="order-footer">
              <strong>Total: ${Number(order.total).toFixed(2)}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
