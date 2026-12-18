
import { useEffect } from "react";
import CustomerLayout from "../../components/customer/customerLayout";
import api from "../../services/api";

function CustomerDashboard() {

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/customer/dashboard");
                console.log(response.data);
            } catch (error) {
                console.error("Dashboard error:", error);
            }
        };

        fetchDashboard();
    }, []);

    return (
        <CustomerLayout>
            <h2>Customer Dashboard</h2>
        </CustomerLayout>
    );
}

export default CustomerDashboard;
