
import { useEffect } from "react";
import CustomerLayout from "../../components/customer/customerLayout";
import api from "../../services/api";

function MyBookings() {

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await api.get("/customer/bookings");
                console.log(response.data);
            } catch (error) {
                console.error("My Bookings error:", error);
            }
        };

        fetchBookings();
    }, []);

    return (
        <CustomerLayout>
            <h2>My Bookings</h2>
        </CustomerLayout>
    );
}

export default MyBookings;
