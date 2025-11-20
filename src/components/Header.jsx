import React from 'react';
import { FaDownload } from 'react-icons/fa';

const Header = () => {
    return (
        <header className="header-nav">
            <div className="header-left">
                <div className="brand-logo">
                    <img src="https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg" alt="Google" className="google-logo" />
                    <span className="product-name">Antigravity</span>
                </div>
                <nav className="nav-links">
                    <a href="#">Product</a>
                    <a href="#">Use Cases <span className="dropdown-arrow">⌄</span></a>
                    <a href="#">Pricing</a>
                    <a href="#">Blog</a>
                    <a href="#">Resources <span className="dropdown-arrow">⌄</span></a>
                </nav>
            </div>
            <div className="header-right">
                <button className="download-btn">
                    Download <FaDownload className="download-icon" />
                </button>
            </div>
        </header>
    );
};

export default Header;
