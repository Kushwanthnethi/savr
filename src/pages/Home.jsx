import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-3 text-primary" to="/">
            Savr
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <Link to="/login" className="nav-link">Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/signup" className="btn btn-primary ms-2">Signup</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center bg-light py-5" id="home" style={{ marginTop: "70px" }}>
        <div className="container">
          <h1 className="display-4 fw-bold">Savr</h1>
          <p className="lead">“Track, Control & Save Smarter.”</p>
          <div className="mt-4">
            <Link to="/signup" className="btn btn-primary btn-lg me-3">
              Get Started
            </Link>
            <a href="#about" className="btn btn-outline-primary btn-lg">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Why Savr Section */}
      <section className="py-5" id="about">
        <div className="container">
          <h2 className="text-center mb-4">Why Savr?</h2>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="card shadow-sm p-4 h-100">
                <h4>📊 Track Expenses</h4>
                <p>Easily record and categorize your daily expenses.</p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="card shadow-sm p-4 h-100">
                <h4>💰 Save More</h4>
                <p>Get insights and control your budget better.</p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="card shadow-sm p-4 h-100">
                <h4>🔒 Secure Data</h4>
                <p>Your expenses are stored safely with full privacy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-4">How It Works?</h2>
          <div className="row text-center g-4">
            <div className="col-md-4">
              <h5>1️⃣ Signup / Login</h5>
              <p>Create your personal account in seconds.</p>
            </div>
            <div className="col-md-4">
              <h5>2️⃣ Add Expenses</h5>
              <p>Log daily expenses with categories.</p>
            </div>
            <div className="col-md-4">
              <h5>3️⃣ View Analytics</h5>
              <p>Get smart insights & track your savings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center py-5">
        <div className="container">
          <h2 className="fw-bold mb-3">Start Tracking Smarter Today!</h2>
          <Link to="/signup" className="btn btn-success btn-lg">
            Start Tracking Now →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">
          © {new Date().getFullYear()} Savr--By Kushwanthnethi. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

