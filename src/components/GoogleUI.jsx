import React from 'react';
import { FaSearch, FaMicrophone, FaTh } from 'react-icons/fa';

const GoogleUI = React.forwardRef((props, ref) => {
    return (
        <div ref={ref} className="google-container">
            <header className="header">
                <div className="header-left">
                    <a href="#" className="physics-element">About</a>
                    <a href="#" className="physics-element">Store</a>
                </div>
                <div className="header-right">
                    <a href="#" className="physics-element">Gmail</a>
                    <a href="#" className="physics-element">Images</a>
                    <div className="icon-wrapper physics-element"><FaTh /></div>
                    <button className="sign-in-btn physics-element">Sign in</button>
                </div>
            </header>

            <main className="main-content">
                <div className="logo-container physics-element">
                    <span style={{ color: '#4285F4' }}>G</span>
                    <span style={{ color: '#EA4335' }}>o</span>
                    <span style={{ color: '#FBBC05' }}>o</span>
                    <span style={{ color: '#4285F4' }}>g</span>
                    <span style={{ color: '#34A853' }}>l</span>
                    <span style={{ color: '#EA4335' }}>e</span>
                </div>

                <div className="search-container physics-element">
                    <FaSearch className="search-icon" />
                    <input type="text" />
                    <FaMicrophone className="mic-icon" />
                </div>

                <div className="buttons-container">
                    <button className="google-btn physics-element">Google Search</button>
                    <button className="google-btn physics-element">I'm Feeling Lucky</button>
                </div>
            </main>

            <footer className="footer">
                <div className="footer-top">
                    <span className="physics-element">India</span>
                </div>
                <div className="footer-bottom">
                    <div className="footer-left">
                        <a href="#" className="physics-element">Advertising</a>
                        <a href="#" className="physics-element">Business</a>
                        <a href="#" className="physics-element">How Search works</a>
                    </div>
                    <div className="footer-right">
                        <a href="#" className="physics-element">Privacy</a>
                        <a href="#" className="physics-element">Terms</a>
                        <a href="#" className="physics-element">Settings</a>
                    </div>
                </div>
            </footer>
        </div>
    );
});

export default GoogleUI;
