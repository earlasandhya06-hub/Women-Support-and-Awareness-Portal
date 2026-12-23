
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <span className="tagline">
            WOMEN EMPOWERMENT AND AWARENESS
          </span>

          <h1>
            Empowering Women,
            <br />
            <span>Creating a Better Future</span>
          </h1>

          <p>
            Welcome to the Women Support and Awareness Portal.
            Find information about women's rights, government
            schemes, helplines and support organizations in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/resources" className="primary-btn">
              Explore Resources
            </Link>

            <a href="#about" className="secondary-btn">
              Learn More
            </a>
          </div>

        </div>

        <div className="hero-image">
          <div className="image-circle">
            <span>♀</span>
            <h2>Women Power</h2>
            <p>Equality • Strength • Support</p>
          </div>
        </div>

      </section>

      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <span className="section-label">
          ABOUT OUR PORTAL
        </span>

        <h2>Supporting Every Woman</h2>

        <p>
          Our Women Support and Awareness Portal is designed
          to provide useful information about women's rights,
          government welfare schemes, legal services and support
          organizations. Our goal is to improve awareness and
          help women discover the resources available to them.
        </p>

      </section>

      {/* RESOURCE CATEGORIES */}

      <section className="resources-section">

        <span className="section-label">
          WHAT WE PROVIDE
        </span>

        <h2>Explore Our Resources</h2>

        <p>
          Discover information and support through our resource categories.
        </p>

        <div className="resource-grid">

          <div className="resource-card">
            <div className="resource-icon">⚖️</div>
            <h3>Women's Rights</h3>
            <p>
              Learn about women's legal rights, protections
              and access to justice.
            </p>
            <Link to="/resources">Learn More</Link>
          </div>

          <div className="resource-card">
            <div className="resource-icon">📋</div>
            <h3>Government Schemes</h3>
            <p>
              Explore government welfare schemes and
              benefits available for eligible women.
            </p>
            <Link to="/resources">Learn More</Link>
          </div>

          <div className="resource-card">
            <div className="resource-icon">📞</div>
            <h3>Helplines</h3>
            <p>
              Find important helpline numbers and
              support services.
            </p>
            <Link to="/resources">Learn More</Link>
          </div>

          <div className="resource-card">
            <div className="resource-icon">🤝</div>
            <h3>Support Organizations</h3>
            <p>
              Discover organizations that provide
              assistance and guidance.
            </p>
            <Link to="/resources">Learn More</Link>
          </div>

        </div>

        <div className="home-resource-button">
          <Link to="/resources" className="primary-btn">
            Explore All Resources
          </Link>
        </div>

      </section>

    </div>
  );
}

export default Home;
