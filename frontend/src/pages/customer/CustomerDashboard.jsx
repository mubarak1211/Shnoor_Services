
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
