
import { useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

function Settings() {

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get("/admin/settings");
                console.log(response.data);
            } catch (error) {
                console.error("Settings error:", error);
            }
        };

        fetchSettings();
    }, []);

    return (
        <AdminLayout>
            <h2>Settings</h2>
        </AdminLayout>
    );
}

export default Settings;
