import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../styles/reel.css";
import "../../styles/liked.css";
import axios from "axios";

const Liked = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [likedItems, setLikedItems] = useState([]);
  useEffect(() => {
    if (user) {
      axios
        .get("http://localhost:3000/api/food/like", {
          params: { user: user._id },
          withCredentials: true,
        })
        .then((response) => {
          console.log("Likes API response:", response);
          let items = [];

          // Handle different response structures
          if (Array.isArray(response.data)) {
            items = response.data;
          } else if (Array.isArray(response.data.likedItems)) {
            items = response.data.likedItems;
          } else if (Array.isArray(response.data.data)) {
            items = response.data.data;
          } else if (response.data && typeof response.data === "object") {
            items = [response.data];
          }

          console.log("Processed liked items:", items);
          setLikedItems(items);
        })
        .catch((error) => {
          console.error("Error fetching liked items:", error);
          setLikedItems([]);
        });
    }
  }, []);
  console.log("Liked items:", likedItems);

  return (
    <div
      className="liked-container"
      style={{
        background: "#000",
        minHeight: "100vh",
        color: "#fff",
        paddingBottom: "80px",
      }}
    >
      <div style={{ padding: "20px" }}>
        <h2 style={{ margin: 0, marginBottom: 24, fontSize: "24px" }}>Liked</h2>
        {likedItems.length === 0 ? (
          <p style={{ opacity: 0.8 }}>You haven't liked any items yet.</p>
        ) : (
          <div className="liked-grid">
            {likedItems.map((item) => (
              <div className="liked-grid-item" key={item._id}>
                <Link
                  to={`/food/${item.food._id}`}
                  state={{ foodId: item.food ? item.food._id : item._id }}
                  className="liked-video-link"
                >
                <video
                  className="liked-video"
                  src={item.food ? item.food.video : item.video}
                  controls
                  playsInline
                  preload="metadata"
                />
                </Link>
                <div className="liked-item-overlay">
                  <p className="liked-desc">
                    {item.food ? item.food.description : item.description}
                  </p>
                  <Link
                    to={`/food-partner/${
                      item.food
                        ? item.food.foodPartner
                        : item.foodPartner
                    }`}
                    state={{ storeId: item._id }}
                    className="liked-visit-btn"
                  >
                    Visit Store
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <nav className="bottom-nav">
        <Link to="/" className="nav-item">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 11.5L12 4l9 7.5"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5 21h14a1 1 0 0 0 1-1V12.5"
              stroke="#fff"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="nav-label">home</span>
        </Link>

        <Link to="/liked" className="nav-item active">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.1 20.55L10.55 19.04C5.4 14.1 2 11.13 2 7.76C2 5.06 4.24 3 6.9 3C8.54 3 10.06 3.8 11 5.08C11.94 3.8 13.46 3 15.1 3C17.76 3 20 5.06 20 7.76C20 11.13 16.6 14.1 11.45 19.04L12.1 20.55Z"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="nav-label">liked</span>
        </Link>

        <Link to="/saved" className="nav-item">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 3H18V21L12 17L6 21V3Z"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="nav-label">saved</span>
        </Link>
      </nav>
    </div>
  );
};

export default Liked;
