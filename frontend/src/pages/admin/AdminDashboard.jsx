
import { useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

function AdminDashboard() {

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/admin/dashboard");
                console.log(response.data);
            } catch (error) {
                console.error("Admin dashboard error:", error);
            }
        };

        fetchDashboard();
    }, []);

    return (
        <AdminLayout>
            <h2>Admin Dashboard</h2>
        </AdminLayout>
    );
}

export default AdminDashboard;
