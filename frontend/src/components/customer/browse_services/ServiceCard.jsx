
import {
    MapPin,
    Phone,
    ArrowUpRight,
    Star,
    HardHat,
    Wrench,
    Sparkles,
    HeartPulse,
    BriefcaseBusiness,
    Users,
    Stethoscope
} from "lucide-react";
import { Link } from "react-router-dom";

function getCategoryIcon(category = "") {
    const name = category.toLowerCase();

    if (name.includes("health") || name.includes("medical")) {
        return Stethoscope;
    }

    if (name.includes("beauty") || name.includes("salon")) {
        return Sparkles;
    }

    if (name.includes("worker")) {
        return HardHat;
    }

    if (name.includes("labour") || name.includes("labor")) {
        return Users;
    }

    if (name.includes("repair") || name.includes("maintenance")) {
        return Wrench;
    }

    if (name.includes("wellness")) {
        return HeartPulse;
    }

    return BriefcaseBusiness;
}

function ServiceCard({ provider }) {
    const CategoryIcon = getCategoryIcon(provider.category_name);

    const rating = Number(provider.rating);
    const hasRating = Number.isFinite(rating) && rating > 0;

    return (
        <div className="service-card">

            <div className="service-card-top">
                <div className="service-card-icon">
                    <CategoryIcon size={25} strokeWidth={1.7} />
                </div>

                <span className="service-category-label">
                    {provider.category_name}
                </span>

                <div className="service-card-arrow">
                    <ArrowUpRight size={19} />
                </div>
            </div>

            <div className="service-card-content">
                <h3>
                    {provider.business_name || provider.full_name}
                </h3>

                <p>
                    {provider.description ||
                        "Connect with this professional to explore available services."}
                </p>
            </div>

            <div className="service-card-info">
                <div>
                    <MapPin size={16} />
                    <span>
                        {[provider.city, provider.state]
                            .filter(Boolean)
                            .join(", ") || "Location not available"}
                    </span>
                </div>

                <div>
                    <Phone size={16} />
                    <span>
                        {provider.phone || "Contact unavailable"}
                    </span>
                </div>
            </div>

            <div className="service-card-footer">
                <div className="service-provider-rating">
                    <Star
                        size={16}
                        fill={hasRating ? "#F5B544" : "none"}
                        color={hasRating ? "#F5B544" : "#A5A0AD"}
                    />
                    <span>
                        {hasRating
                            ? `${rating.toFixed(1)} · ${provider.review_count || 0} ${Number(provider.review_count) === 1 ? "review" : "reviews"}`
                            : "New provider"}
                    </span>
                </div>

                <Link
                    className="service-book-btn"
                    to={`/customer/book-appointment?providerId=${encodeURIComponent(provider.id)}`}
                >
                    Book Now
                    <ArrowUpRight size={17} />
                </Link>
            </div>

        </div>
    );
}

export default ServiceCard;
