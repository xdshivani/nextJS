import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header__logo">MyApp</div>

      <nav className="header__nav">
        <a href="/">Home</a>
        <a href="/features">Features</a>
        <a href="/pricing">Pricing</a>
        <a href="/about">About</a>
      </nav>

      <div className="header__actions">
        <button className="btn login-btn">Login</button>
        <button className="btn signup-btn">Sign Up</button>
      </div>
    </header>
  );
}
