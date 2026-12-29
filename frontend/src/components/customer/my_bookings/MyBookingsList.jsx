import BookingCard from "./BookingCard";

function MyBookingsList({ bookings }) {
    return (
        <div className="my-bookings-list">
            {bookings.length > 0 ? (
                bookings.map((booking) => (
                    <BookingCard
                        key={booking.id}
                        booking={booking}
                    />
                ))
            ) : (
                <div className="no-bookings">
                    <h3>No bookings found</h3>
                    <p>You don't have any appointments in this section.</p>
                </div>
            )}
        </div>
    );
}

export default MyBookingsList;