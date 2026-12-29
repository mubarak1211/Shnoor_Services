
import { useEffect, useState } from "react";
import CustomerLayout from "../../components/customer/CustomerLayout";
import api from "../../services/api";

import MyBookingsHeading from "../../components/customer/my_bookings/MyBookingHeading";
import BookingFilters from "../../components/customer/my_bookings/BookingFilters";
import MyBookingsList from "../../components/customer/my_bookings/MyBookingsList";

import "../../styles/customer/myBookings.css";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [activeFilter, setActiveFilter] = useState("upcoming");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await api.get("/customer/bookings");

                setBookings(response.data.data.bookings);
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
    }, []);

    const counts = {
        upcoming: bookings.filter(
            (booking) => booking.booking_category === "upcoming"
        ).length,

        completed: bookings.filter(
            (booking) => booking.booking_category === "completed"
        ).length,

        cancelled: bookings.filter(
            (booking) => booking.booking_category === "cancelled"
        ).length
    };

    const filteredBookings = bookings.filter(
        (booking) => booking.booking_category === activeFilter
    );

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
                    <MyBookingsList bookings={filteredBookings} />
                )}
            </div>
        </CustomerLayout>
    );
}

export default MyBookings;
