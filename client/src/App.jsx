
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./pages/Home";
import Resources from "./pages/Resources";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AddResource from "./pages/AddResource";
import EditResource from "./pages/EditResource";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav>
          <h2>Women Support Portal</h2>

          <div>
            <Link to="/">Home</Link>{" | "}
            <Link to="/resources">Resources</Link>{" | "}
            <Link to="/admin-login">Admin Login</Link>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/resources"
              element={<Resources />}
            />

            <Route
              path="/admin-login"
              element={<AdminLogin />}
            />

            <Route
              path="/admin-dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="/add-resource"
              element={<AddResource />}
            />

            <Route
              path="/edit-resource/:id"
              element={<EditResource />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
