// src/components/HeroSection.jsx
import React from 'react';

const HeroSection = ({ data }) => {
    return (
        <section className="hero-section" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/${data.image})` }}>
            <div className="container">
                <div className="hero-content">
                    <h1>{data.title}</h1>
                    <p>{data.description}</p>
                    <button className="btn-primary">{data.buttonText}</button>
                </div>
                {/* Image handled by background-image in CSS for styling flexibility */}
            </div>
        </section>
    );
};

export default HeroSection;