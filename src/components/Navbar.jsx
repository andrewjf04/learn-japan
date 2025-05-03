import japanFlag from "../assets/home-nav-images/Flag_of_Japan.svg";
import "./Navbar.css";
import { Link } from "react-router";

function Navbar() {
    return (
        <header>
            <div className="logo-and-title-container">
                <img src={japanFlag} alt="Japan Image" className="japan-image" />
                <h1>Learn about Japan</h1>
            </div>
            <nav className="navbar">
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/cities">Cities</Link>
                    </li>
                    <li>
                        <Link to="/history">History</Link>
                    </li>
                    <li>
                        <Link to="/food">Food</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;