
import { useEffect } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";

import ProviderWelcome from "../../components/provider/provider_dashboard/ProviderWelcome";
import ProviderStats from "../../components/provider/provider_dashboard/ProviderStats";
import TodaySchedule from "../../components/provider/provider_dashboard/TodaySchedule";
import ScheduleSummary from "../../components/provider/provider_dashboard/ScheduleSummary";

import "../../styles/provider/providerDashboard.css";

function ProviderDashboard() {

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/provider/dashboard");
                console.log(response.data);
            } catch (error) {
                console.error("Dashboard error:", error);
            }
        };

        fetchDashboard();
    }, []);

    return (
        <ProviderLayout>
            <div className="provider-dashboard">

                <ProviderWelcome />

                <ProviderStats />

                <div className="provider-dashboard-bottom">
                    <TodaySchedule />
                    <ScheduleSummary />
                </div>

            </div>
        </ProviderLayout>
    );
}

export default ProviderDashboard;
