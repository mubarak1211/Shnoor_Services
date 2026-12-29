
import { useEffect, useState } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";

import ProviderWelcome from "../../components/provider/provider_dashboard/ProviderWelcome";
import ProviderStats from "../../components/provider/provider_dashboard/ProviderStats";
import TodaySchedule from "../../components/provider/provider_dashboard/TodaySchedule";
import ScheduleSummary from "../../components/provider/provider_dashboard/ScheduleSummary";

import "../../styles/provider/providerDashboard.css";

function ProviderDashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/provider/dashboard");

                if (response.data.success) {
                    setDashboard(response.data.data);
                }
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
        <ProviderLayout>
            <div className="provider-dashboard">
                {loading ? (
                    <p>Loading dashboard...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : dashboard ? (
                    <>
                        <ProviderWelcome
                            name={dashboard.provider?.full_name}
                        />

                        <ProviderStats
                            stats={dashboard.stats}
                        />

                        <div className="provider-dashboard-bottom">
                            <TodaySchedule
                                appointments={dashboard.appointments || []}
                            />

                            <ScheduleSummary
                                stats={dashboard.stats}
                            />
                        </div>
                    </>
                ) : null}
            </div>
        </ProviderLayout>
    );
}

export default ProviderDashboard;
