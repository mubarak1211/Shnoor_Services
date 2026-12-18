
import { useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

function Appointments() {

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await api.get("/admin/appointments");
                console.log(response.data);
            } catch (error) {
                console.error("Appointments error:", error);
            }
        };

        fetchAppointments();
    }, []);

    return (
        <AdminLayout>
            <h2>Appointments</h2>
        </AdminLayout>
    );
}

export default Appointments;
