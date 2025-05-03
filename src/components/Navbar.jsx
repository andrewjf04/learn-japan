import japanFlag from "../assets/home-nav-images/Flag_of_Japan.svg";
import "./Navbar.css";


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
                        <a href="/">Home</a>
                    </li>
                    <li>
                        <a href="/cities">Cities</a>
                    </li>
                    <li>
                        <a href="/history">History</a>
                    </li>
                    <li>
                        <a href="/food">Food</a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;