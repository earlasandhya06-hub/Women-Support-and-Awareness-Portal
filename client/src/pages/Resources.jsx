
import React, { useEffect, useState } from "react";
import API from "../api";

function Resources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await API.get("/resources");
        setResources(response.data);
      } catch (error) {
        console.error("Error fetching resources:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const categories = [
    "All",
    ...new Set(resources.map((item) => item.category))
  ];

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(search.toLowerCase()) ||
      resource.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || resource.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="resources-container">
        <h2>Loading resources...</h2>
      </div>
    );
  }

  return (
    <div className="resources-container">

      <h1>Women Support Resources</h1>

      <p className="resources-subtitle">
        Discover government schemes, rights and support services
        available for women.
      </p>

      <div className="resource-filters">

        <input
          type="text"
          className="search-input"
          placeholder="Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "All"
                ? "All Categories"
                : item}
            </option>
          ))}
        </select>

      </div>

      <p className="resource-count">
        Showing {filteredResources.length} of {resources.length} resources
      </p>

      {filteredResources.length === 0 ? (
        <p className="no-resources">
          No matching resources found.
        </p>
      ) : (
        <div className="resources-grid">

          {filteredResources.map((resource) => (
            <div className="resource-card" key={resource._id}>

              <h2>{resource.title}</h2>

              <span className="resource-category">
                {resource.category}
              </span>

              <p>{resource.description}</p>

              {resource.contactNumber &&
                resource.contactNumber !== "Leave blank" && (
                  <p>
                    <strong>Contact:</strong>{" "}
                    {resource.contactNumber}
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

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Resources;
