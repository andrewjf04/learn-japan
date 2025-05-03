import { Link } from "react-router";

function FeatureCard({ to, img, alt, title, description }) {
    return (
        <Link to={to} className="card">
            <div className="card-image">
                <img src={img} alt={alt} />
            </div>
            <div className="card-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </Link>
    );
}

export default FeatureCard;
