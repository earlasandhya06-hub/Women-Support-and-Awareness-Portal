
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AdminDashboard() {
  const [resources, setResources] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const fetchResources = async () => {
    try {
      const response = await API.get("/resources");
      setResources(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load resources");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin-login");
      return;
    }

    fetchResources();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("adminToken");

      await API.delete(`/resources/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setMessage("Resource deleted successfully!");
      fetchResources();

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to delete resource"
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin-login");
  };

  return (
    <div className="admin-container">

      <h1>Admin Dashboard</h1>

      <button onClick={handleLogout}>
        Logout
      </button>

      <button onClick={() => navigate("/add-resource")}>
        + Add New Resource
      </button>

      <p>{message}</p>

      <h2>Manage Resources</h2>

      <p>Total Resources: {resources.length}</p>

      {resources.length === 0 ? (
        <p>No resources available yet.</p>
      ) : (
        resources.map((resource) => (

          <div
            className="admin-resource-card"
            key={resource._id}
          >

            <h3>{resource.title}</h3>

            <p>
              <strong>Category:</strong> {resource.category}
            </p>

            <p>{resource.description}</p>

            {resource.contactNumber &&
              resource.contactNumber !== "Leave blank" && (
                <p>
                  <strong>Contact:</strong> {resource.contactNumber}
                </p>
              )}

            {resource.websiteLink && (
              <p>
                <strong>Website:</strong>{" "}
                <a
                  href={resource.websiteLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Website
                </a>
              </p>
            )}

            <button
              onClick={() =>
                navigate(`/edit-resource/${resource._id}`)
              }
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(resource._id)}
            >
              Delete
            </button>

          </div>

        ))
      )}

    </div>
  );
}

export default AdminDashboard;
