import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

import AppointmentsHeading from "../../components/admin/admin_appointments/AppointmentsHeading";
import AppointmentsStats from "../../components/admin/admin_appointments/AppointmentsStats";
import AppointmentsTable from "../../components/admin/admin_appointments/AppointmentsTable";

import "../../styles/admin/adminAppointments.css";

function Appointments() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await api.get("/admin/appointments");

                if (response.data.success) {
                    setAppointments(response.data.appointments);
                }
            } catch (error) {
                console.error("Appointments error:", error);

                setError(
                    error.response?.data?.message ||
                    "Failed to fetch appointments"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, []);

    return (
        <AdminLayout>
            <div className="admin-appointments">
                <AppointmentsHeading />

                {loading ? (
                    <div className="appointments-empty">
                        Loading appointments...
                    </div>
                ) : error ? (
                    <div className="appointments-empty">
                        {error}
                    </div>
                ) : (
                    <>
                        <AppointmentsStats appointments={appointments} />

                        <AppointmentsTable appointments={appointments} />
                    </>
                )}
            </div>
        </AdminLayout>
    );
}

export default Appointments;