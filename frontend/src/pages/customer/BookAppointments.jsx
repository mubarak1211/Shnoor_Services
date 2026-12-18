
import { useEffect } from "react";
import CustomerLayout from "../../components/customer/customerLayout";
import api from "../../services/api";

function BookAppointment() {

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get("/customer/book-appointment");
                console.log(response.data);
            } catch (error) {
                console.error("Book Appointment error:", error);
            }
        };

        fetchData();
    }, []);

    return (
        <CustomerLayout>
            <h2>Book Appointment</h2>
        </CustomerLayout>
    );
}

export default BookAppointment;
