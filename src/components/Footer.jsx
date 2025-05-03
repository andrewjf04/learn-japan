import { Link } from "react-router";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/cities">Cities</Link>
                    <Link to="/history">History</Link>
                    <Link to="/food">Food</Link>
                </div>
                <p className="footer-copy">
                    © 2025 All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
