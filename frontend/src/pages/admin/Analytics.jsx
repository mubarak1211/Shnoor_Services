
import { useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

function Analytics() {

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await api.get("/admin/analytics");
                console.log(response.data);
            } catch (error) {
                console.error("Analytics error:", error);
            }
        };

        fetchAnalytics();
    }, []);

    return (
        <AdminLayout>
            <h2>Analytics</h2>
        </AdminLayout>
    );
}

export default Analytics;
