// src/components/TrustedCompanies.jsx
import React from 'react';

const TrustedCompanies = ({ data }) => {
    return (
        <section className="trusted-companies-section">
            <div className="container">
                <p>{data.title}</p>
                <div className="company-logos">
                    {data.logos.map((logo, index) => (
                        <img key={index} src={`${process.env.PUBLIC_URL}/images/${logo}`} alt="Company Logo" />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustedCompanies;