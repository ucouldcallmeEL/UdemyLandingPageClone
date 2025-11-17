// src/App.js
import React from 'react';
import './App.css'; // Import the CSS file
import { dummyData } from './data'; // Import the dummy data

// Import all components
import TopBanner from './components/TopBanner';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import EssentialSkills from './components/EssentialSkills';
import AiEraSection from './components/AiEraSection';
import SkillsTransform from './components/SkillsTransform';
import TrustedCompanies from './components/TrustedCompanies';

function App() {
    return (
        <div className="App">
            <TopBanner data={dummyData.topBanner} />
            <Header data={dummyData.header} />
            <HeroSection data={dummyData.heroSection} />
            <EssentialSkills data={dummyData.essentialSkills} />
            <AiEraSection data={dummyData.aiEraSection} />
            <SkillsTransform data={dummyData.skillsTransform} />
            <TrustedCompanies data={dummyData.trustedCompanies} />
        </div>
    );
}

export default App;