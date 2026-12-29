import { LogOut } from "lucide-react";

function AccountActions({ onLogout, loading }) {
    return (
        <div className="settings-card settings-logout-card">
            <div className="settings-card-header">
                <div>
                    <h3>Account Actions</h3>
                    <p>Sign out of your provider account.</p>
                </div>

                <div className="settings-icon logout-icon">
                    <LogOut size={21} />
                </div>
            </div>

            <div className="settings-logout-content">
                <div>
                    <h4>Logout</h4>
                    <p>You will need to log in again to access your account.</p>
                </div>

                <button
                    type="button"
                    className="settings-logout-btn"
                    onClick={onLogout}
                    disabled={loading}
                >
                    <LogOut size={17} />
                    {loading ? "Logging out..." : "Logout"}
                </button>
            </div>
        </div>
    );
}

export default AccountActions;