import React from 'react';
import "../App.css";

function SpiceCard({ image, title, description }) {
    return (
        <div
        className="wide-rectangle"
        style={{ backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
        }}>
        <div className="container">
            <h2>{title}</h2>
            <p>{description}</p>
            </div>
        </div>
    );
}

export default SpiceCard;