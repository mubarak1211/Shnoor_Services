import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProviderLayout from "../../components/provider/ProviderLayout";
import AccountSettings from "../../components/provider/settings/AccountSettings";
import SecuritySettings from "../../components/provider/settings/SecuritySettings";
import AccountActions from "../../components/provider/settings/AccountActions";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import "../../styles/provider/settings.css";

function Settings() {
    const [provider, setProvider] = useState(null);
    const [loading, setLoading] = useState(true);
    const [logoutLoading, setLogoutLoading] = useState(false);
    const [error, setError] = useState("");

    const { logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get("/provider/settings");

                setProvider(response.data.data.provider);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load account settings."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    const handleLogout = async () => {
        setLogoutLoading(true);

        const success = await logout();

        if (success) {
            navigate("/auth/login", { replace: true });
        } else {
            setError("Logout failed. Please try again.");
        }

        setLogoutLoading(false);
    };

    return (
        <ProviderLayout>
            <div className="provider-settings-page">

                <div className="settings-page-heading">
                    <div>
                        <h2>Settings</h2>
                        <p>Manage your account and security preferences.</p>
                    </div>
                </div>

                {error && (
                    <div className="settings-message error">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="settings-loading">
                        Loading settings...
                    </div>
                ) : (
                    <div className="settings-sections">
                        <AccountSettings provider={provider} />
                        <SecuritySettings />
                        <AccountActions
                            onLogout={handleLogout}
                            loading={logoutLoading}
                        />
                    </div>
                )}

            </div>
        </ProviderLayout>
    );
}

export default Settings;