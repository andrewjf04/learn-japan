import React from "react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-links">
                    <a href="/">Home</a>
                    <a href="/cities">Cities</a>
                    <a href="/history">History</a>
                    <a href="/food">Food</a>
                </div>
                <p className="footer-copy">
                    © 2025 All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
