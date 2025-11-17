// src/components/Header.jsx
import React from 'react';

const Header = ({ data }) => {
    return (
        <header className="main-header">
            <div className="container">
                <div className="logo">{data.logo}</div>
                <nav>
                    <ul>
                        {data.navLinks.map((link, index) => (
                            <li key={index}><a href={link.url}>{link.text}</a></li>
                        ))}
                    </ul>
                </nav>
                <div className="search-bar">
                    <input type="text" placeholder={data.searchPlaceholder} />
                </div>
                <div className="auth-buttons">
                    {data.authLinks.map((link, index) => (
                        <button key={index} className={link.type === 'primary' ? 'btn-primary' : 'btn-secondary'}>
                            {link.text}
                        </button>
                    ))}
                    <button className="icon-btn">🌐</button>
                </div>
            </div>
        </header>
    );
};

export default Header;