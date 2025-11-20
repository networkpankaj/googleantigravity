import React from 'react';

const ExperienceLiftoff = () => {
    return (
        <div className="liftoff-container">
            <div className="liftoff-content">
                <div className="liftoff-header">
                    <h2 className="liftoff-title">Experience liftoff</h2>

                    <div className="liftoff-links">
                        <div className="link-column">
                            <span className="column-header">Product</span>
                            <a href="#">Download</a>
                            <a href="#">Product</a>
                            <a href="#">Docs</a>
                            <a href="#">Changelog</a>
                        </div>
                        <div className="link-column">
                            <span className="column-header">Resources</span>
                            <a href="#">Blog</a>
                            <a href="#">Pricing</a>
                            <a href="#">Use Cases</a>
                        </div>
                    </div>
                </div>

                <div className="massive-text-container">
                    <h1 className="massive-text">Antigravity</h1>
                </div>

                <footer className="bottom-footer">
                    <div className="footer-left">
                        <span className="google-logo-text">Google</span>
                    </div>
                    <div className="footer-right">
                        <a href="#">About Google</a>
                        <a href="#">Google Products</a>
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default ExperienceLiftoff;
