
import { useEffect, useState } from "react";
import CustomerLayout from "../../components/customer/CustomerLayout";
import api from "../../services/api";

import CustomerWelcome from "../../components/customer/cusomer_dashboard/CustomerWelcome";
import CustomerStats from "../../components/customer/cusomer_dashboard/CustomerStats";
import UpcomingAppointments from "../../components/customer/cusomer_dashboard/UpcomingAppointments";
import RecentActivity from "../../components/customer/cusomer_dashboard/RecentActivity";

import "../../styles/customer/customerDashboard.css";

function CustomerDashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [actionMessage, setActionMessage] = useState("");
    const [cancellingAppointmentId, setCancellingAppointmentId] = useState(null);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/customer/dashboard");

                setDashboard(response.data.data);
            } catch (error) {
                console.error("Dashboard error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const handleCancelAppointment = async (appointment) => {
        const providerName = appointment.provider_name || "this provider";

        if (!window.confirm(`Cancel your appointment with ${providerName}?`)) {
            return;
        }

        setActionError("");
        setActionMessage("");
        setCancellingAppointmentId(appointment.id);

        try {
            await api.put(`/customer/bookings/${appointment.id}/cancel`);

            setActionMessage("Appointment cancelled successfully.");

            setDashboard((current) => {
                if (!current) return current;

                const now = new Date().toISOString();

                return {
                    ...current,
                    stats: {
                        ...current.stats,
                        upcoming: Math.max(0, Number(current.stats.upcoming) - 1),
                        cancelled: Number(current.stats.cancelled) + 1
                    },
                    upcomingAppointments: current.upcomingAppointments.filter(
                        (item) => item.id !== appointment.id
                    ),
                    recentActivity: [
                        {
                            id: appointment.id,
                            appointment_id: appointment.id,
                            activity_type: "APPOINTMENT_CANCELLED",
                            description: `Appointment with ${providerName} | Token #${appointment.token_number}`,
                            created_at: now
                        },
                        ...current.recentActivity.filter(
                            (item) => item.appointment_id !== appointment.id
                        )
                    ].slice(0, 5)
                };
            });

            try {
                const response = await api.get("/customer/dashboard");
                setDashboard(response.data.data);
            } catch {
                // The cancelled booking is already reflected in local state.
            }
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                "Unable to cancel this appointment. Please try again."
            );
        } finally {
            setCancellingAppointmentId(null);
        }
    };

    return (
        <CustomerLayout>
            <div className="customer-dashboard">

                {loading ? (
                    <p>Loading dashboard...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : dashboard ? (
                    <>
                        <CustomerWelcome
                            customer={dashboard.customer}
                        />

                        <CustomerStats
                            stats={dashboard.stats}
                        />

                        <div className="customer-dashboard-bottom">
                            <UpcomingAppointments
                                appointments={dashboard.upcomingAppointments}
                                onCancel={handleCancelAppointment}
                                cancellingAppointmentId={cancellingAppointmentId}
                                actionError={actionError}
                                actionMessage={actionMessage}
                            />

                            <RecentActivity
                                activities={dashboard.recentActivity}
                            />
                        </div>
                    </>
                ) : null}

            </div>
        </CustomerLayout>
    );
}

export default CustomerDashboard;
