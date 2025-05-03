import { Link } from "react-router";
import "./Home.css";
import FeatureCard from "../components/Home/FeatureCard";

import japanCountryImage from "../assets/home-nav-images/japanimage.png";
import tokyoTower from "../assets/home-nav-images/tokyotower.jpg";
import japanCastle from "../assets/home-nav-images/japancastle.png";
import japanFood from "../assets/home-nav-images/japanfood.png";

function Home() {
    return (
        <main className="homepage">

            <section className="welcome">
                <img src={tokyoTower} alt="Tokyo Tower" className="tokyo-tower-img" />
                <div>
                    <h2>Welcome to the Japan Explorer!</h2>
                    <p>
                        Discover the major cities, history, and flavors of Japan.
                        Click a section below to start exploring!
                    </p>
                </div>
            </section>

            <section className="feature-cards">
                <FeatureCard
                    to="/cities"
                    img={japanCountryImage}
                    alt="Japan Country Shape Image"
                    title="Map"
                    description="Explore Japan's major cities interactively."
                />
                <FeatureCard
                    to="/history"
                    img={japanCastle}
                    alt="japanese castle cartoon art"
                    title="Timeline"
                    description="Journey through the history of Japan."
                />
                <FeatureCard
                    to="/food"
                    img={japanFood}
                    alt="japan cartoon ramen art"
                    title="Food Menu"
                    description="Learn about Japan's delicious and iconic foods."
                />
            </section>
        </main>
    );
}

export default Home;
