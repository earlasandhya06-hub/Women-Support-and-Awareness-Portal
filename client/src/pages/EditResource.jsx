
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

function EditResource() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "Rights",
    description: "",
    contactNumber: "",
    websiteLink: ""
  });

  const [message, setMessage] = useState("Loading resource...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const response = await API.get(`/resources/${id}`);

        const resource = response.data.resource || response.data;

        setFormData({
          title: resource.title || "",
          category: resource.category || "Rights",
          description: resource.description || "",
          contactNumber: resource.contactNumber || "",
          websiteLink: resource.websiteLink || ""
        });

        setMessage("");
      } catch (error) {
        console.error("Fetch error:", error);
        setMessage("Unable to load resource.");
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("adminToken");

      await API.put(`/resources/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      alert("Resource updated successfully!");
      navigate("/admin-dashboard");

    } catch (error) {
      console.error("Update error:", error);

      setMessage(
        error.response?.data?.message ||
        "Unable to update resource."
      );
    }
  };

  if (loading) {
    return (
      <div className="admin-container">
        <h1>Edit Resource</h1>
        <p>Loading resource...</p>
      </div>
    );
  }

  return (
    <div className="admin-container">

      <h1>Edit Resource</h1>

      <p>Update the resource information below.</p>

      <form onSubmit={handleSubmit}>

        <label>Resource Title</label>

        <input
          type="text"
          name="title"
          placeholder="Resource Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Category</label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="Rights">Women's Rights</option>
          <option value="Scheme">Government Schemes</option>
        </select>

        <label>Description</label>

        <textarea
          name="description"
          placeholder="Enter Description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="5"
        />

        <label>Contact Number</label>

        <input
          type="text"
          name="contactNumber"
          placeholder="Contact Number"
          value={formData.contactNumber}
          onChange={handleChange}
        />

        <label>Website Link</label>

        <input
          type="url"
          name="websiteLink"
          placeholder="Website Link"
          value={formData.websiteLink}
          onChange={handleChange}
        />

        <button type="submit">
          Update Resource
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

export default EditResource;
