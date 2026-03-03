import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import "../../styles/reel.css";

const Food = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const containerRef = useRef(null);

  // Fetch single video by ID
  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:3000/api/food/${id}`, {
          withCredentials: true,
        })
        .then((res) => {
          console.log("Food item response:", res.data);
          setVideo(res.data.foodItem);

          // Check if current user has liked this video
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

            if (currentUserId && res.data) {
              const item = res.data;
              let liked = false;
              let saved = false;

              // Check liked status
              if (Array.isArray(item.likes)) {
                liked = item.likes.some((l) => {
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
              } else if (item.liked === true || item.isLiked === true) {
                liked = true;
              } else if (Array.isArray(item.likedBy)) {
                liked = item.likedBy.some((l) =>
                  typeof l === "string"
                    ? l === currentUserId
                    : l._id === currentUserId,
                );
              }

              // Check saved status
              if (Array.isArray(item.saves)) {
                saved = item.saves.some((s) => {
                  if (!s) return false;
                  if (typeof s === "string") return s === currentUserId;
                  if (typeof s === "object")
                    return (
                      s._id === currentUserId ||
                      s.id === currentUserId ||
                      s.user === currentUserId
                    );
                  return false;
                });
              } else if (item.saved === true || item.isSaved === true) {
                saved = true;
              }

              setIsLiked(liked);
              setIsSaved(saved);
            }
          } catch (e) {
            console.warn("Error checking liked/saved status", e);
          }

          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching food item:", err);
          alert(`Error loading video: ${err.message}`);
          setLoading(false);
        });
    }
  }, [id]);

  // Auto-play/pause video based on intersection
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !video) return;

    const videoElement = container.querySelector("video");
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            videoElement.play().catch(() => {});
          } else {
            videoElement.pause();
            videoElement.currentTime = 0;
          }
        });
      },
      { threshold: [0.6] },
    );

    observer.observe(videoElement);
    return () => observer.disconnect();
  }, [video]);

  const user = JSON.parse(localStorage.getItem("user"));

  async function handleLike() {
    if (!user || !video) return;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/like",
        { food: video._id, user: user._id },
        { withCredentials: true },
      );

      if (response.data.like) {
        console.log("Liked video");
        setIsLiked(true);
        setVideo((prev) => ({
          ...prev,
          likeCount: (prev.likeCount || 0) + 1,
        }));
      } else {
        console.log("Unliked video");
        setIsLiked(false);
        setVideo((prev) => ({
          ...prev,
          likeCount: Math.max(0, (prev.likeCount || 0) - 1),
        }));
      }
    } catch (error) {
      console.error("Error liking video:", error);
    }
  }

  async function handleSave() {
    if (!user || !video) return;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/save",
        { food: video._id, user: user._id },
        { withCredentials: true },
      );

      if (response.data.save) {
        console.log("Saved video");
        setIsSaved(true);
        setVideo((prev) => ({
          ...prev,
          saves: (prev.saves || 0) + 1,
        }));
      } else {
        console.log("Unsaved video");
        setIsSaved(false);
        setVideo((prev) => ({
          ...prev,
          saves: Math.max(0, (prev.saves || 0) - 1),
        }));
      }
    } catch (error) {
      console.error("Error saving video:", error);
    }
  }

  if (loading) {
    return <div className="reel-loading">Loading video...</div>;
  }

  if (!video) {
    return <div className="reel-loading">Video not found</div>;
  }

  return (
    <div className="reel-container food-page" ref={containerRef}>
      <section className="reel-item">
        <div className="reel-overlay">
          <p className="reel-desc">{video.description}</p>
          <Link
            to={`/food-partner/${video.foodPartner}`}
            state={{ storeId: video._id }}
            className="reel-visit-btn"
          >
            Visit Store
          </Link>
        </div>

        <div className="reel-actions">
          <button
            className="action-btn"
            title="Like"
            onClick={() => handleLike()}
          >
            <svg
              className={isLiked ? "liked-icon" : ""}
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
            <span className="action-count">{video.likeCount ?? 0}</span>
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
            <span className="action-count">{video.comments ?? 0}</span>
          </button>

          <button
            className="action-btn"
            title="Save"
            onClick={() => handleSave()}
          >
            <svg
              className={isSaved ? "saved-icon" : ""}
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
            <span className="action-count">{video.saves ?? 0}</span>
          </button>
        </div>

        <video
          className="reel-video"
          src={video.video}
          playsInline
          muted
          loop
          preload="metadata"
        />
      </section>
    </div>
  );
};

export default Food;
