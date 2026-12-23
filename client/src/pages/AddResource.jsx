
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AddResource() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Rights");
  const [description, setDescription] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [websiteLink, setWebsiteLink] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("adminToken");

      await API.post(
        "/resources",
        {
          title,
          category,
          description,
          contactNumber,
          websiteLink
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Resource added successfully!");
      navigate("/admin-dashboard");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to add resource"
      );
    }
  };

  return (
    <div className="admin-container">

      <h1>Add New Resource</h1>

      <p>
        Add useful women support information and government resources.
      </p>

      <form onSubmit={handleSubmit}>

        <label>Resource Title</label>

        <input
          type="text"
          placeholder="Enter resource title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Category</label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Rights">Women's Rights</option>
          <option value="Scheme">Government Schemes</option>
        </select>

        <label>Description</label>

        <textarea
          placeholder="Enter resource description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          minLength={20}
        />

        <label>Contact Number</label>

        <input
          type="text"
          placeholder="Enter contact number (optional)"
          value={contactNumber}
          onChange={(e) => setContactNumber(e.target.value)}
        />

        <label>Website Link</label>

        <input
          type="url"
          placeholder="https://example.com"
          value={websiteLink}
          onChange={(e) => setWebsiteLink(e.target.value)}
        />

        <button type="submit">
          Add Resource
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin-dashboard")}
        >
          Back to Dashboard
        </button>

      </form>

      <p>{message}</p>

    </div>
  );
}

export default AddResource;
