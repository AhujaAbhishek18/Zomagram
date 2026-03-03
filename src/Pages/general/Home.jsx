import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../../styles/reel.css";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [likedVideos, setLikedVideos] = useState({});
  const [savedVideos, setSavedVideos] = useState({});
  const containerRef = useRef(null);

  // Fetch videos from backend
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food", {
        withCredentials: true,
      })
      .then((res) => {
        console.log("Full API Response:", res);
        console.log("Response Data:", res.data);

        let foodItems = [];

        // Check different possible response structures
        if (Array.isArray(res.data)) {
          foodItems = res.data;
        } else if (Array.isArray(res.data.foodItems)) {
          foodItems = res.data.foodItems;
        } else if (Array.isArray(res.data.data)) {
          foodItems = res.data.data;
        } else if (res.data && typeof res.data === "object") {
          foodItems = [res.data];
        }

        console.log("Processed foodItems:", foodItems);

        // Validate each item has required fields
        const validItems = foodItems.filter(
          (item) => item && item.video && item.description,
        );

        console.log("Valid items:", validItems);
        setVideos(validItems);

        // build liked map for current user so previously liked items render red
        try {
          const raw =
            localStorage.getItem("user") ||
            localStorage.getItem("userData") ||
            localStorage.getItem("currentUser") ||
            null;
          const currentUser = raw ? JSON.parse(raw) : null;
          const currentUserId =
            currentUser &&
            (currentUser._id || currentUser.id || currentUser.userId);
          const likedMap = {};
          if (currentUserId) {
            const checkLiked = (it) => {
              if (!it) return false;
              if (Array.isArray(it.likes)) {
                return it.likes.some((l) => {
                  if (!l) return false;
                  if (typeof l === "string") return l === currentUserId;
                  if (typeof l === "object")
                    return (
                      l._id === currentUserId ||
                      l.id === currentUserId ||
                      l.user === currentUserId
                    );
                  return false;
                });
              }
              if (it.liked === true || it.isLiked === true) return true;
              if (Array.isArray(it.likedBy)) {
                return it.likedBy.some((l) =>
                  typeof l === "string"
                    ? l === currentUserId
                    : l._id === currentUserId,
                );
              }
              return false;
            };

            validItems.forEach((it) => {
              likedMap[it._id] = checkLiked(it);
            });
          }

          setLikedVideos(likedMap);
        } catch (e) {
          console.warn("Error computing liked map", e);
        }

        setLoading(false);
      })
      .catch((err) => {
        alert(`Error loading videos: ${err.message}`);
        setVideos([]);
        setLoading(false);
      });
  }, []);

  // Auto-play/pause videos based on intersection
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const videoElements = container.querySelectorAll("video");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            video.play().catch(() => {});
          } else {
            video.pause();
            video.currentTime = 0;
          }
        });
      },
      { threshold: [0.6] },
    );

    videoElements.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [videos]);

  if (loading) {
    return <div className="reel-loading">Loading videos...</div>;
  }
  const user = JSON.parse(localStorage.getItem("user"));

  async function handleLike(item) {
    const response = await axios.post(
      "http://localhost:3000/api/food/like",
      { food: item._id, user: user._id },
      { withCredentials: true },
    );
    if (response.data.like) {
      setLikedVideos((prev) => ({ ...prev, [item._id]: true }));

      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video._id === item._id
            ? { ...video, likeCount: video.likeCount + 1 }
            : video,
        ),
      );
    } else {
      setLikedVideos((prev) => ({ ...prev, [item._id]: false }));
      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video._id === item._id
            ? { ...video, likeCount: video.likeCount - 1 }
            : video,
        ),
      );
    }
  }
  async function bookmarkVideo(item) {
    const response = await axios.post(
      "http://localhost:3000/api/food/save",
      { food: item._id, user: user._id },
      { withCredentials: true },
    );

    if (response.data.save) {
      setSavedVideos((prev) => ({ ...prev, [item._id]: true }));
      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video._id === item._id
            ? { ...video, saveCount: video.saveCount + 1 }
            : video,
        ),
      );
    } else {
      setSavedVideos((prev) => ({ ...prev, [item._id]: false }));
      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video._id === item._id
            ? { ...video, saveCount: video.saveCount - 1 }
            : video,
        ),
      );
    }
  }

  return (
    <div className="reel-container" ref={containerRef}>
      {videos.map((item) => (
        <section className="reel-item" key={item._id}>
          <div className="reel-overlay">
            <p className="reel-desc">{item.description}</p>
            <Link
              to={`/food-partner/${item.foodPartner}`}
              state={{ storeId: item._id }}
              className="reel-visit-btn"
            >
              Visit Store
            </Link>
            <Link
              to="/cart"
              state={{ itemId: item._id }}
              className="reel-cart-btn"
            >
              Add to Cart
            </Link>
          </div>

          <div className="reel-actions">
            <button
              className={`action-btn`}
              title="Like"
              onClick={() => handleLike(item)}
            >
              <svg
                className={likedVideos[item._id] ? "liked-icon" : ""}
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.1 20.55L10.55 19.04C5.4 14.1 2 11.13 2 7.76C2 5.06 4.24 3 6.9 3C8.54 3 10.06 3.8 11 5.08C11.94 3.8 13.46 3 15.1 3C17.76 3 20 5.06 20 7.76C20 11.13 16.6 14.1 11.45 19.04L12.1 20.55Z"
                  stroke="#fff"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="action-count">{item.likeCount ?? 23}</span>
            </button>

            <button className="action-btn" title="Comments">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                  stroke="#fff"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="action-count">{item.comments ?? 45}</span>
            </button>
            <button
              className="action-btn"
              title="Save"
              onClick={() => bookmarkVideo(item)}
            >
              <svg
                className={savedVideos[item._id] ? "saved-icon" : ""}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 3H18V21L12 17L6 21V3Z"
                  stroke="#fff"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="action-count">{item.saveCount ?? 23}</span>
            </button>
          </div>
          <video
            className="reel-video"
            src={item.video}
            playsInline
            muted
            loop
            preload="metadata"
          />
        </section>
      ))}
      <nav className="bottom-nav">
        <Link to="/" className="nav-item active">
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

        <Link to="/liked" className="nav-item">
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

export default Home;
