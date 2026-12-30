
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CustomerLayout from "../../components/customer/CustomerLayout";
import api from "../../services/api";

import MyBookingsHeading from "../../components/customer/my_bookings/MyBookingHeading";
import BookingFilters from "../../components/customer/my_bookings/BookingFilters";
import MyBookingsList from "../../components/customer/my_bookings/MyBookingsList";
import BookingDetailsModal from "../../components/customer/my_bookings/BookingDetailsModal";

import "../../styles/customer/myBookings.css";

function MyBookings() {
    const [searchParams] = useSearchParams();
    const [bookings, setBookings] = useState([]);
    const [activeFilter, setActiveFilter] = useState("upcoming");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedBooking, setSelectedBooking] = useState(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await api.get("/customer/bookings");
                const fetchedBookings = response.data.data.bookings || [];
                setBookings(fetchedBookings);

                const appointmentId = searchParams.get("appointmentId");
                if (appointmentId) {
                    const appointment = fetchedBookings.find(
                        (booking) => String(booking.id) === appointmentId
                    );

                    if (appointment) {
                        setActiveFilter("all");
                        setSelectedBooking(appointment);
                    }
                }
            } catch (error) {
                console.error("Bookings error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load bookings"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [searchParams]);

    const currentTime = Date.now();

    const matchesFilter = (booking, filter) => {
        const status = booking.status?.toUpperCase();

        if (filter === "all") return true;
        if (filter === "upcoming") {
            return (
                ["PENDING", "CONFIRMED"].includes(status) &&
                new Date(booking.appointment_start).getTime() >= currentTime
            );
        }

        return status === filter.toUpperCase();
    };

    const filterValues = [
        "all",
        "upcoming",
        "pending",
        "confirmed",
        "completed",
        "cancelled",
        "rejected"
    ];

    const counts = Object.fromEntries(
        filterValues.map((filter) => [
            filter,
            bookings.filter((booking) => matchesFilter(booking, filter)).length
        ])
    );

    const filteredBookings = bookings.filter((booking) =>
        matchesFilter(booking, activeFilter)
    );

    const handleReviewSubmitted = (bookingId, review) => {
        const reviewFields = {
            review_id: review.id,
            review_rating: review.rating,
            review_comment: review.comment
        };

        setBookings((current) => current.map((booking) =>
            booking.id === bookingId ? { ...booking, ...reviewFields } : booking
        ));
        setSelectedBooking((current) => current?.id === bookingId
            ? { ...current, ...reviewFields }
            : current
        );
    };

    return (
        <CustomerLayout>
            <div className="my-bookings-page">
                <MyBookingsHeading />

                <BookingFilters
                    activeFilter={activeFilter}
                    setActiveFilter={setActiveFilter}
                    counts={counts}
                />

                {loading ? (
                    <p>Loading bookings...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <MyBookingsList
                        bookings={filteredBookings}
                        onViewDetails={setSelectedBooking}
                    />
                )}
            </div>

            {selectedBooking && (
                <BookingDetailsModal
                    key={selectedBooking.id}
                    booking={selectedBooking}
                    onClose={() => setSelectedBooking(null)}
                    onReviewSubmitted={handleReviewSubmitted}
                />
            )}
        </CustomerLayout>
    );
}

export default MyBookings;
