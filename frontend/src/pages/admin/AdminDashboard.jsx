import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

import DashboardHeading from "../../components/admin/admin_dashboard/DashboardHeading";
import DashboardStats from "../../components/admin/admin_dashboard/DashboardStats";
import ActivityOverview from "../../components/admin/admin_dashboard/ActivityOverview";
import AppointmentStatus from "../../components/admin/admin_dashboard/AppointmentStatus";
import RecentActivities from "../../components/admin/admin_dashboard/RecentActivities";
import TopProviders from "../../components/admin/admin_dashboard/TopProviders";

import "../../styles/admin/adminDashboard.css";

function AdminDashboard() {
    const [dashboardData, setDashboardData] = useState({
        stats: {},
        appointmentStatus: [],
        activityOverview: [],
        recentActivities: [],
        topProviders: []
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/admin/dashboard");

                if (response.data.success) {
                    setDashboardData(response.data.dashboard);
                }
            } catch (error) {
                console.error("Admin dashboard error:", error);
                setError(
                    error.response?.data?.message ||
                    "Failed to load dashboard data"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    return (
        <AdminLayout>
            <div className="admin-dashboard">
                <DashboardHeading />

                {loading ? (
                    <div className="dashboard-loading">
                        Loading dashboard...
                    </div>
                ) : error ? (
                    <div className="dashboard-error">
                        {error}
                    </div>
                ) : (
                    <>
                        <DashboardStats
                            stats={dashboardData.stats}
                        />

                        <div className="dashboard-middle">
                            <ActivityOverview
                                activity={dashboardData.activityOverview}
                            />

                            <AppointmentStatus
                                statuses={dashboardData.appointmentStatus}
                            />
                        </div>

                        <div className="dashboard-bottom">
                            <RecentActivities
                                activities={dashboardData.recentActivities}
                            />

                            <TopProviders
                                providers={dashboardData.topProviders}
                            />
                        </div>
                    </>
                )}
            </div>
        </AdminLayout>
    );
}

export default AdminDashboard;