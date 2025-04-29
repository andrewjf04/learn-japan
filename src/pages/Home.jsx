import japanCountryImage from "../assets/japanimage.png";
import tokyoTower from "../assets/tokyotower.jpg";
import japanCastle from "../assets/japancastle.png";
import japanFood from "../assets/japanfood.png";
import { Link } from "react-router";
import "./Home.css";

function Home() {
    return (
        <main className="homepage">
            <section className="welcome">
                <img src={tokyoTower} alt="Japan" className="tokyo-tower-img" />
                <div>
                    <h2>Welcome to the Japan Explorer!</h2>
                    <p>
                        Discover the major cities, history, and flavors of Japan. Click a section below to start exploring!
                    </p>
                </div>
            </section>

            <section className="feature-cards">
                <Link to="/cities" className="card card-row">
                    <div className="card-image">
                        <img src={japanCountryImage} alt="Map" />
                    </div>
                    <div className="card-content">
                        <h3>Map</h3>
                        <p>Explore Japan's major cities interactively.</p>
                    </div>
                </Link>

                <Link to="/history" className="card card-row">
                    <div className="card-image">
                        <img src={japanCastle} alt="Timeline" />
                    </div>
                    <div className="card-content">
                        <h3>Timeline</h3>
                        <p>Journey through the fascinating history of Japan.</p>
                    </div>
                </Link>

                <Link to="/food" className="card card-row">
                    <div className="card-image">
                        <img src={japanFood} alt="Food" />
                    </div>
                    <div className="card-content">
                        <h3>Food Menu</h3>
                        <p>Learn about Japan's delicious and iconic foods.</p>
                    </div>
                </Link>
            </section>
        </main>
    );
}

export default Home;