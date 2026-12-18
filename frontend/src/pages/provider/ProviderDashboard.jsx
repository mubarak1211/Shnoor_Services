
import { useEffect } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";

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
            <h2>Provider Dashboard</h2>
        </ProviderLayout>
    );
}

export default ProviderDashboard;
