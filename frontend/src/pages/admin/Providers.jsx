
import { useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

function Providers() {

    useEffect(() => {
        const fetchProviders = async () => {
            try {
                const response = await api.get("/admin/providers");
                console.log(response.data);
            } catch (error) {
                console.error("Providers error:", error);
            }
        };

        fetchProviders();
    }, []);

    return (
        <AdminLayout>
            <h2>Providers</h2>
        </AdminLayout>
    );
}

export default Providers;
