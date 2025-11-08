import React from "react";
import { Link } from "react-router-dom";
//import "./App.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-logo">Spice Explorer</div>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/statistics">Statistics</Link></li>
                <li><Link to="/description">About</Link></li>
                <li><Link to="/history">Spices History</Link></li>
                <li><Link to="/comments">Comments</Link></li>
            </ul>
        </nav>
    )
}

export default Navbar;