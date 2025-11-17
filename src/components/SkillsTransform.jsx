// src/components/SkillsTransform.jsx
import React from 'react';

const SkillsTransform = ({ data }) => {
    return (
        <section className="skills-transform-section">
            <div className="container">
                <h2>{data.title}</h2>
                <p>{data.description}</p>
                <div className="categories">
                    {data.categories.map((category, index) => (
                        <button key={index} className="category-btn">{category}</button>
                    ))}
                </div>
                <div className="courses-grid">
                    {data.courses.map(course => (
                        <div key={course.id} className="course-card">
                            <img src={`${process.env.PUBLIC_URL}/images/${course.image}`} alt={course.title} />
                            <div className="badge">{course.badge}</div>
                            <h3>{course.title}</h3>
                            <p className="instructor">{course.instructor}</p>
                            <div className="rating">⭐ {course.rating} ({course.numRatings})</div>
                            <p className="price">E£{course.price.toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <a href="#" className="view-all-link">{data.viewAllCoursesText} &rarr;</a>
            </div>
        </section>
    );
};

export default SkillsTransform;