
import { useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

function Commission() {

    useEffect(() => {
        const fetchCommissions = async () => {
            try {
                const response = await api.get("/admin/commissions");
                console.log(response.data);
            } catch (error) {
                console.error("Commissions error:", error);
            }
        };

        fetchCommissions();
    }, []);

    return (
        <AdminLayout>
            <h2>Commission</h2>
        </AdminLayout>
    );
}

export default Commission;
