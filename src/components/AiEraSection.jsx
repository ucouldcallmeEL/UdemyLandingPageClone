// src/components/AiEraSection.jsx
import React from 'react';

const AiEraSection = ({ data }) => {
    return (
        <section className="ai-era-section">
            <div className="container">
                <div className="ai-era-content">
                    <h2>{data.title}</h2>
                    <p>{data.description}</p>
                    <ul>
                        {data.features.map((feature, index) => (
                            <li key={index}>
                                {/* Using process.env.PUBLIC_URL for icon paths as well */}
                                {/* <img src={`${process.env.PUBLIC_URL}/images/${feature.icon}`} alt="" /> */}
                                <span>{feature.text}</span>
                            </li>
                        ))}
                    </ul>
                    <button className="btn-primary">{data.buttonText}</button>
                    <p className="price">Starting at {data.price}</p>
                </div>
                <div className="ai-era-images">
                    <img src={`${process.env.PUBLIC_URL}/images/${data.mainImage}`} alt="AI illustration" className="main-ai-img" />
                </div>
            </div>
        </section>
    );
};

export default AiEraSection;