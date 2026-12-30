import { useState } from "react";
import {
    CalendarDays,
    CheckCircle2,
    Clock,
    Hash,
    MessageSquareText,
    Star,
    Tag,
    UserRound,
    X
} from "lucide-react";
import api from "../../../services/api";

function formatDate(value) {
    if (!value) return "Not available";
    return new Date(value).toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function formatTime(value) {
    if (!value) return "Not available";
    return new Date(value).toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}

function BookingDetailsModal({ booking, onClose, onReviewSubmitted }) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [reviewing, setReviewing] = useState(false);
    const [reviewError, setReviewError] = useState("");
    const [reviewSuccess, setReviewSuccess] = useState("");

    if (!booking) return null;

    const handleReview = async (event) => {
        event.preventDefault();
        if (!rating) {
            setReviewError("Choose a star rating before submitting.");
            return;
        }

        try {
            setReviewing(true);
            setReviewError("");
            const response = await api.post(`/customer/bookings/${booking.id}/review`, {
                rating,
                comment
            });
            const review = response.data.data.review;
            onReviewSubmitted(booking.id, review);
            setReviewSuccess("Thanks for sharing your experience.");
        } catch (error) {
            setReviewError(
                error.response?.data?.message || "Unable to submit your review. Please try again."
            );
        } finally {
            setReviewing(false);
        }
    };

    const status = booking.status?.toLowerCase() || "pending";
    const statusLabel = booking.status
        ? booking.status.charAt(0) + booking.status.slice(1).toLowerCase()
        : "Pending";

    return (
        <div className="booking-modal-overlay" onClick={onClose}>
            <section
                className="booking-details-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="booking-details-title"
                onClick={(event) => event.stopPropagation()}
            >
                <header className="booking-modal-header">
                    <div>
                        <p>Appointment #{booking.id}</p>
                        <h2 id="booking-details-title">Booking details</h2>
                    </div>
                    <button type="button" className="booking-modal-close" onClick={onClose} aria-label="Close details">
                        <X size={20} />
                    </button>
                </header>

                <div className="booking-modal-provider">
                    <div className="booking-modal-avatar"><UserRound size={25} /></div>
                    <div>
                        <h3>{booking.provider_name}</h3>
                        <p>{booking.provider_full_name || booking.category_name}</p>
                    </div>
                    <span className={`booking-status ${status}`}>{statusLabel}</span>
                </div>

                <div className="booking-modal-info-grid">
                    <div className="booking-info-item">
                        <CalendarDays size={17} />
                        <div><span>Date</span><strong>{formatDate(booking.appointment_start)}</strong></div>
                    </div>
                    <div className="booking-info-item">
                        <Clock size={17} />
                        <div>
                            <span>Time</span>
                            <strong>{formatTime(booking.appointment_start)} – {formatTime(booking.appointment_end)}</strong>
                        </div>
                    </div>
                    <div className="booking-info-item">
                        <Tag size={17} />
                        <div><span>Category / service</span><strong>{booking.category_name || "Service"} · {booking.service_name}</strong></div>
                    </div>
                    <div className="booking-info-item">
                        <Hash size={17} />
                        <div><span>Queue token</span><strong>{booking.token_number ?? "Not assigned"}</strong></div>
                    </div>
                </div>

                {booking.customer_note && (
                    <div className="booking-modal-note">
                        <h4><MessageSquareText size={16} /> Your note</h4>
                        <p>{booking.customer_note}</p>
                    </div>
                )}

                {booking.cancellation_reason && (
                    <div className="booking-modal-note">
                        <h4>Cancellation details</h4>
                        <p>{booking.cancellation_reason}</p>
                    </div>
                )}

                {booking.review_id ? (
                    <div className="booking-review-existing">
                        <h4>Your review</h4>
                        <div className="booking-review-stars" aria-label={`${booking.review_rating} out of 5 stars`}>
                            {Array.from({ length: 5 }, (_, index) => (
                                <Star key={index} size={18} fill={index < Number(booking.review_rating) ? "currentColor" : "none"} />
                            ))}
                            <strong>{booking.review_rating}/5</strong>
                        </div>
                        {booking.review_comment && <p>{booking.review_comment}</p>}
                    </div>
                ) : booking.status === "COMPLETED" ? (
                    <form className="booking-review-form" onSubmit={handleReview}>
                        <h4>How was your appointment?</h4>
                        <p>Leave a rating for {booking.provider_name}.</p>
                        <div className="booking-rating-picker" role="radiogroup" aria-label="Rating">
                            {Array.from({ length: 5 }, (_, index) => {
                                const value = index + 1;
                                return (
                                    <button
                                        key={value}
                                        type="button"
                                        role="radio"
                                        aria-checked={rating === value}
                                        aria-label={`${value} star${value === 1 ? "" : "s"}`}
                                        className={rating >= value ? "active" : ""}
                                        onClick={() => setRating(value)}
                                    >
                                        <Star size={26} fill={rating >= value ? "currentColor" : "none"} />
                                    </button>
                                );
                            })}
                        </div>
                        <textarea
                            value={comment}
                            maxLength={1000}
                            onChange={(event) => setComment(event.target.value)}
                            placeholder="Add a comment about your experience (optional)"
                            rows={3}
                        />
                        {reviewError && <p className="booking-review-error">{reviewError}</p>}
                        {reviewSuccess && <p className="booking-review-success"><CheckCircle2 size={16} />{reviewSuccess}</p>}
                        <button className="booking-review-submit" type="submit" disabled={reviewing || Boolean(reviewSuccess)}>
                            {reviewing ? "Submitting..." : reviewSuccess ? "Review submitted" : "Submit review"}
                        </button>
                    </form>
                ) : null}
            </section>
        </div>
    );
}

export default BookingDetailsModal;
