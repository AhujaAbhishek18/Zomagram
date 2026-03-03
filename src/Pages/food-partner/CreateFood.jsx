import React, { useState, useRef } from "react";
import "../../styles/create-food.css";
import axios from "axios";
import {useNavigate} from "react-router-dom";

const CreateFood = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setVideoFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description || !videoFile) {
      alert("Please provide name, description and a video file.");
      return;
    }

    const form = new FormData();
    form.append("name", name);
    form.append("description", description);
    form.append("video", videoFile);

    try {
      setSubmitting(true);
      // replace URL with your actual endpoint
      const res = await axios.post("http://localhost:3000/api/food", form, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      console.log("Upload response:", res.data);
      alert("Food item created successfully");
      setName("");
      setDescription("");
      setVideoFile(null);
      setPreview(null);
      if (fileRef.current) fileRef.current.value = null;
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setSubmitting(false);
      navigate("/");
    }
  };

  return (
    <div className="cf-page">
      <form className="cf-form" onSubmit={handleSubmit}>
        <h2>Create Food</h2>

        <label className="cf-label" htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          className="cf-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter food name"
          required
        />

        <label className="cf-label" htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          className="cf-textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description"
          rows={4}
          required
        />

        <label className="cf-label" htmlFor="video">Video</label>
        <input
          id="video"
          name="video"
          ref={fileRef}
          className="cf-input"
          type="file"
          accept="video/*"
          onChange={handleFileChange}
          required
        />

        {preview && (
          <div className="cf-preview">
            <video src={preview} controls muted style={{ width: "100%", height: "auto" }} />
          </div>
        )}

        <button className="cf-btn" type="submit" disabled={submitting}>
          {submitting ? "Creating..." : "Create Food"}
        </button>
      </form>
    </div>
  );
};

export default CreateFood;
