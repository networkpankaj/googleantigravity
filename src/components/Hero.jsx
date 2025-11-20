import React from 'react';

const Hero = () => {
    return (
        <div className="hero-container">
            <div className="hero-content">
                <div className="hero-logo">
                    {/* Approximating the logo from the image - A colorful 'A' or similar. 
               For now using a placeholder SVG that looks somewhat like the abstract A/Triangle */}
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 5L35 30H5L20 5Z" fill="#4285F4" stroke="#4285F4" strokeWidth="2" strokeLinejoin="round" />
                        <path d="M20 5L28 30H12L20 5Z" fill="#EA4335" />
                        <path d="M15 20H25" stroke="#FBBC05" strokeWidth="2" />
                    </svg>
                    <span className="hero-brand-text">Google Antigravity</span>
                </div>

                <h1 className="success-message">You have successfully authenticated.</h1>

                <p className="redirect-text">
                    You should be redirected back to the product. <a href="#" className="click-here-link">Click here</a> if not working.
                </p>

                <div className="hero-footer-links">
                    <a href="#">Docs</a>
                    <span className="separator">|</span>
                    <a href="#">Twitter</a>
                </div>
            </div>
        </div>
    );
};

export default Hero;
