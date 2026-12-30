
import { useEffect, useState } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import AppointmentStats from "../../components/provider/appointments/AppointmentStats";
import AppointmentRequests from "../../components/provider/appointments/AppointmentRequests";
import AppointmentFilters from "../../components/provider/appointments/AppointmentFilters";
import AllAppointments from "../../components/provider/appointments/AllAppointments";
import AppointmentDetails from "../../components/provider/appointments/AppointmentDetails";
import api from "../../services/api";
import "../../styles/provider/Appointments.css";

const getTodayIST = () => {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());
};

function Appointments() {
    const [appointments, setAppointments] = useState([]);
    const [activeFilter, setActiveFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const today = getTodayIST();

    const fetchAppointments = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/provider/appointments");

            setAppointments(
                response.data.data.appointments || []
            );
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch appointments"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const pendingAppointments = appointments.filter(
        (appointment) => appointment.status === "PENDING"
    );

    const stats = {
        today: appointments.filter(
            (appointment) =>
                appointment.date === today &&
                ["PENDING", "CONFIRMED"].includes(appointment.status)
        ).length,

        upcoming: appointments.filter(
            (appointment) =>
                appointment.date > today &&
                ["PENDING", "CONFIRMED"].includes(appointment.status)
        ).length,

        completed: appointments.filter(
            (appointment) => appointment.status === "COMPLETED"
        ).length,

        cancelled: appointments.filter(
            (appointment) =>
                ["CANCELLED", "REJECTED"].includes(appointment.status)
        ).length
    };

    const updateAppointmentStatus = async (id, status) => {
        const endpoints = {
            CONFIRMED: "confirm",
            REJECTED: "reject",
            COMPLETED: "complete",
            CANCELLED: "cancel"
        };

        try {
            setError("");

            await api.put(
                `/provider/appointments/${id}/${endpoints[status]}`
            );

            setAppointments((previousAppointments) =>
                previousAppointments.map((appointment) =>
                    appointment.id === id
                        ? { ...appointment, status }
                        : appointment
                )
            );
            setSelectedAppointment((appointment) =>
                appointment?.id === id
                    ? { ...appointment, status }
                    : appointment
            );
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update appointment"
            );
        }
    };

    return (
        <ProviderLayout>
            <div className="provider-appointments-page">

                <div className="appointments-heading">
                    <div>
                        <h2>Appointments</h2>
                        <p>
                            Manage appointment requests and track your bookings.
                        </p>
                    </div>
                </div>

                {error && (
                    <p className="appointments-error">
                        {error}
                    </p>
                )}

                {loading ? (
                    <p>Loading appointments...</p>
                ) : (
                    <>
                        <AppointmentStats stats={stats} />

                        <AppointmentRequests
                            appointments={pendingAppointments}
                            onConfirm={(id) =>
                                updateAppointmentStatus(id, "CONFIRMED")
                            }
                            onReject={(id) =>
                                updateAppointmentStatus(id, "REJECTED")
                            }
                        />

                        <AppointmentFilters
                            activeFilter={activeFilter}
                            setActiveFilter={setActiveFilter}
                        />

                        <AllAppointments
                            appointments={appointments}
                            activeFilter={activeFilter}
                            today={today}
                            onComplete={(id) =>
                                updateAppointmentStatus(id, "COMPLETED")
                            }
                            onCancel={(id) =>
                                updateAppointmentStatus(id, "CANCELLED")
                            }
                            onView={setSelectedAppointment}
                        />
                    </>
                )}

                <AppointmentDetails
                    appointment={selectedAppointment}
                    onClose={() => setSelectedAppointment(null)}
                />

            </div>
        </ProviderLayout>
    );
}

export default Appointments;
