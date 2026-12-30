import { useEffect, useState } from "react";
import { MessageSquareText, Star } from "lucide-react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";
import "../../styles/provider/reviews.css";

const ratingRows = [
    [5, "five_star"],
    [4, "four_star"],
    [3, "three_star"],
    [2, "two_star"],
    [1, "one_star"]
];

function Reviews() {
    const [reviews, setReviews] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const response = await api.get("/provider/reviews");
                setReviews(response.data.data.reviews || []);
                setStats(response.data.data.stats || {});
            } catch (requestError) {
                setError(requestError.response?.data?.message || "Unable to load reviews.");
            } finally {
                setLoading(false);
            }
        };

        fetchReviews();
    }, []);

    const total = Number(stats.total_reviews || 0);

    return (
        <ProviderLayout>
            <div className="provider-reviews-page">
                <header className="provider-reviews-heading">
                    <div>
                        <h2>Customer reviews</h2>
                        <p>Feedback customers leave after completed appointments.</p>
                    </div>
                </header>

                <section className="provider-review-summary">
                    <div className="provider-review-average">
                        <strong>{Number(stats.average_rating || 0).toFixed(1)}</strong>
                        <div className="provider-review-average-stars" aria-label={`${stats.average_rating || 0} out of 5 stars`}>
                            {Array.from({ length: 5 }, (_, index) => (
                                <Star key={index} size={19} fill={index < Math.round(Number(stats.average_rating || 0)) ? "currentColor" : "none"} />
                            ))}
                        </div>
                        <span>{total} {total === 1 ? "review" : "reviews"}</span>
                    </div>

                    <div className="provider-review-breakdown">
                        {ratingRows.map(([rating, key]) => {
                            const count = Number(stats[key] || 0);
                            const percent = total ? (count / total) * 100 : 0;
                            return (
                                <div className="provider-rating-row" key={rating}>
                                    <span>{rating} <Star size={13} fill="currentColor" /></span>
                                    <div className="provider-rating-track"><div style={{ width: `${percent}%` }} /></div>
                                    <small>{count}</small>
                                </div>
                            );
                        })}
                    </div>
                </section>

                <section className="provider-review-list-section">
                    <h3>Recent feedback</h3>
                    {loading ? (
                        <p className="provider-reviews-message">Loading reviews...</p>
                    ) : error ? (
                        <p className="provider-reviews-message error">{error}</p>
                    ) : reviews.length ? (
                        <div className="provider-review-list">
                            {reviews.map((review) => (
                                <article className="provider-review-card" key={review.id}>
                                    <div className="provider-review-card-top">
                                        <div className="provider-review-customer-avatar">
                                            {(review.customer_name || "C").slice(0, 1).toUpperCase()}
                                        </div>
                                        <div className="provider-review-customer">
                                            <h4>{review.customer_name || "Customer"}</h4>
                                            <span>{new Date(review.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                                        </div>
                                        <div className="provider-review-rating-pill">
                                            <Star size={14} fill="currentColor" /> {review.rating}/5
                                        </div>
                                    </div>
                                    <p className="provider-review-comment">
                                        {review.comment || "The customer left a rating without a comment."}
                                    </p>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="provider-reviews-empty">
                            <MessageSquareText size={24} />
                            <h4>No reviews yet</h4>
                            <p>Customer feedback will appear here after a completed appointment is reviewed.</p>
                        </div>
                    )}
                </section>
            </div>
        </ProviderLayout>
    );
}

export default Reviews;
