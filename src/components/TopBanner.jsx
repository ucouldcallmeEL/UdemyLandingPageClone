// src/components/TopBanner.jsx
import React from 'react';

const TopBanner = ({ data }) => {
    return (
        <div className="top-banner">
            <p>{data.offerText} <span>Ends in {data.endTime}.</span></p>
            <button>{data.buttonText}</button>
        </div>
    );
};

export default TopBanner;