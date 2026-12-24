import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import GeneralContext from "./GeneralContext";

const Orders = () => {
  const generalContext = React.useContext(GeneralContext);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await axios.get("http://localhost:3002/allOrders");
        setOrders(response.data);
      } catch (requestError) {
        setError(
          requestError.response?.data?.error || "Could not load orders.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, [generalContext.orderVersion]);

  if (isLoading) {
    return <p role="status">Loading orders...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (orders.length > 0) {
    return (
      <>
        <h3 className="title">Orders ({orders.length})</h3>
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.name}</td>
                  <td>{order.qty}</td>
                  <td>{Number(order.price).toFixed(2)}</td>
                  <td>{order.mode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  return (
    <div className="orders">
      <div className="no-orders">
        <p>You haven't placed any orders yet</p>

        <Link to="/" className="btn">
          Get started
        </Link>
      </div>
    </div>
  );
};

export default Orders;
