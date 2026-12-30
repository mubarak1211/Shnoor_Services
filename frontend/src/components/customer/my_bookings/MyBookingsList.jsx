import { Link } from "react-router-dom";
import BookingCard from "./BookingCard";

function MyBookingsList({ bookings, onViewDetails }) {
    return (
        <div className="my-bookings-list">
            {bookings.length > 0 ? (
                bookings.map((booking) => (
                    <BookingCard
                        key={booking.id}
                        booking={booking}
                        onViewDetails={onViewDetails}
                    />
                ))
            ) : (
                <div className="no-bookings">
                    <h3>No bookings found</h3>
                    <p>You don't have any appointments in this section.</p>
                    <Link to="/customer/book-appointment">
                        Book an appointment
                    </Link>
                </div>
            )}
        </div>
    );
}

export default MyBookingsList;
