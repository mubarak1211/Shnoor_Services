import { useEffect, useState } from "react";
import CustomerLayout from "../../components/customer/CustomerLayout";
import AccountSettings from "../../components/customer/settings/AccountSettings";
import PasswordSettings from "../../components/customer/settings/PasswordSettings";
import "../../styles/customer/Settings.css";
import api from "../../services/api";

function Settings() {
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get("/customer/settings");

                setSettings(response.data.data.settings);

            } catch (error) {
                console.error("Settings error:", error);

                setError(
                    error.response?.data?.message ||
                    "Failed to load account settings."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    return (
        <CustomerLayout>
            <div className="customer-settings-page">

                <div className="settings-heading">
                    <h2>Settings</h2>
                    <p>Manage your account and security settings.</p>
                </div>

                {loading ? (
                    <p>Loading settings...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <div className="settings-content">
                        <AccountSettings settings={settings} />
                        <PasswordSettings />
                    </div>
                )}

            </div>
        </CustomerLayout>
    );
}

export default Settings;