// src/components/EssentialSkills.jsx
import React from 'react';

const EssentialSkills = ({ data }) => {
    return (
        <section className="essential-skills-section">
            <div className="container">
                <div className="section-text">
                    <h2>{data.title}</h2>
                    <p>{data.description}</p>
                </div>
                <div className="course-cards">
                    {data.courses.map(course => (
                        <div key={course.id} className="course-card">
                            <img src={`${process.env.PUBLIC_URL}/images/${course.image}`} alt={course.title} />
                            <div className="course-info">
                                <h3>{course.title}</h3>
                                <p>{course.learners}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EssentialSkills;