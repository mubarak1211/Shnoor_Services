
import { useEffect } from "react";
import CustomerLayout from "../../components/customer/customerLayout";
import api from "../../services/api";

function Settings() {

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get("/customer/settings");
                console.log(response.data);
            } catch (error) {
                console.error("Settings error:", error);
            }
        };

        fetchSettings();
    }, []);

    return (
        <CustomerLayout>
            <h2>Settings</h2>
        </CustomerLayout>
    );
}

export default Settings;
