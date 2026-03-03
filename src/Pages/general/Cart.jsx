import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../../styles/cart.css";
import axios from "axios";
import { Link } from "react-router-dom";

const Cart = () => {
  const location = useLocation();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [foodPartner, setFoodPartner] = useState(null);

  const itemId = location.state?.itemId;

  // Fetch cart items from backend
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:3000/api/food/${itemId}`, {
        withCredentials: true,
      })
      .then((res) => {
        
        let items = [];

        // Handle different response structures
        if (Array.isArray(res.data)) {
          items = res.data;
        } else if (Array.isArray(res.data.items)) {
          items = res.data.items;
        } else if (Array.isArray(res.data.cartItems)) {
          items = res.data.cartItems;
        } else if (res.data && typeof res.data === "object") {
          items = [res.data];
        }

        setCartItems(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching cart:", err.message);
        setCartItems([]);
        setLoading(false);
      });
  }, [itemId]);
  // convert stored entries into tuple style ([foodItem, qty]) if not already
  const sampleItems = cartItems.map((entry) => {
    if (Array.isArray(entry)) return entry;
    // entry might be object with foodItem and qty
    return [entry.foodItem || entry, entry.qty || 1];
  });

  const foodPartnerId = sampleItems[0]?.[0]?.foodPartner || null;

  // add handler for the add buttons; increase qty if exists, otherwise push new pair
  const addItem = (foodItem) => {
    setCartItems((prev) => {
      // search existing entry
      const idx = prev.findIndex((e) => {
        const item = Array.isArray(e) ? e[0] : e.foodItem || e;
        return item?._id === foodItem._id;
      });
      if (idx !== -1) {
        // clone and update
        const updated = [...prev];
        const entry = updated[idx];
        if (Array.isArray(entry)) {
          updated[idx] = [entry[0], entry[1] + 1];
        } else {
          updated[idx] = {
            foodItem: entry.foodItem || entry,
            qty: (entry.qty || 1) + 1,
          };
        }
        return updated;
      }
      // not present, add new tuple
      return [...prev, [foodItem, 1]];
    });
  };

  const totalAmount = sampleItems.reduce(
    (sum, it) => sum + it[0].price * it[1],
    0,
  );

  // Fetch food partner details
  useEffect(() => {
    if (!foodPartnerId) return;

    axios
      .get(`http://localhost:3000/api/food-partner/${foodPartnerId}`, {
        withCredentials: true,
      })
      .then((response) => {
        
        setFoodPartner(response.data);
      })
      .catch((err) => {
        console.error("Error fetching food partner details:", err.message);
      });
  }, [foodPartnerId]);


  return (
    <div className="cart-page">
      <header className="cart-header">
        <button className="back-btn" onClick={() => window.history.back()}>
          ←
        </button>
        <h1>My Cart</h1>
      </header>

      {loading ? (
        <div className="loading-message">Loading cart...</div>
      ) : sampleItems.length === 0 ? (
        <div className="empty-cart">Your cart is empty</div>
      ) : (
        <>
          <div className="cart-items">
            {sampleItems.map((it, idx) => {
              const food = it[0];
              const qty = it[1];
              return (
                <div className="cart-item" key={food._id + idx}>
                  <div className="item-thumb">
                    <video
                      className="item-video thumb-placeholder"
                      src={food.video}
                    />
                  </div>
                  <div className="item-info">
                    <div className="item-name">{food.name}</div>
                    <div className="item-business">{food.description}</div>
                  </div>
                  <div className="item-right">
                    <div className="item-price">₹{food.price}</div>
                    <div className="item-qty">x{qty}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* table summary section */}
          <div className="cart-table">
            <table>
              <thead>
                <tr>
                  <th>item</th>
                  <th>price</th>
                  <th>qty</th>
                  <th>to be paid</th>
                </tr>
              </thead>
              <tbody>
                {sampleItems.map((it, idx) => {
                  const food = it[0];
                  const qtyVal = it[1];
                  return (
                    <tr key={food._id + idx}>
                      <td>{food.name}</td>
                      <td>₹{food.price}</td>
                      <td>{qtyVal}</td>
                      <td>₹{food.price * qtyVal}</td>
                    </tr>
                  );
                })}
                <tr className="total-row">
                  <td colSpan={3}>Total Amount</td>
                  <td>₹{totalAmount}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="cart-more">
            <h2>More from {foodPartner?.foodPartner.name || "Partner"}</h2>
            <div className="more-list">
              {foodPartner?.foodItems?.map((i) => (
                <div className="more-item" key={i._id}>
                  <Link
                    to={`/food/${i._id}`}
                    state={{ foodId: i._id }}
                    className="more-video-link">
                      <video
                    className="thumb-placeholder small"
                    src={i.video}
                  ></video>
                  </Link>
                  
                  <button className="add-small-btn" onClick={() => addItem(i)}>
                    +Add
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="cart-summary">
            <div className="summary-row">
              <span>Total Amount</span>
              <span>₹{totalAmount}</span>
            </div>
            <button className="checkout-btn">Proceed to Pay</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
