import React from "react";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "../../styles/profile.css";
import axios from "axios";
import { useParams } from "react-router-dom";
import {  Link }from "react-router-dom"; 

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        console.log("Profile data:", response.data);
        setProfile(response.data.foodPartner);
        console.log("Food items:", response.data.foodItems);
        setVideos(response.data.foodItems);
      })
      .catch((error) => {
        console.error("Error fetching profile data:", error);
        // Handle error (e.g., show error message)
      });
  }, [id]);

  return (
    <div className="pf-page">
      <div className="pf-card">
        <div className="pf-top">
          <div className="pf-avatar" >
            <img 
            style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "50%",
                }}
            src={ "https://images.pexels.com/photos/3861447/pexels-photo-3861447.jpeg"} alt="profilepic" />
            </div>

          <div className="pf-info">
            <div className="pf-pill">{profile?.name || "Business Name"}</div>
            <div className="pf-pill">{profile?.address || "Address"}</div>
          </div>
        </div>

        <div className="pf-stats">
          <div className="pf-stat">
            <div className="pf-stat-label">total meals</div>
            <div className="pf-stat-value">43</div>
          </div>
          <div className="pf-stat">
            <div className="pf-stat-label">customer serve</div>
            <div className="pf-stat-value">15K</div>
          </div>
        </div>

        <div className="pf-divider" />

        <div className="pf-grid">
          {videos.map((i) => (
            <div className="pf-grid-item" key={i._id}>
              <Link
              to={`/food/${i._id}`}
              state={{ foodId: i._id }}
              className="pf-video-link"
              >
              <video
                src={i.video}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "6px",
                }}
              /></Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
