function AccountSettings({ provider }) {
    return (
        <div className="settings-card">
            <div className="settings-card-header">
                <div>
                    <h3>Account Information</h3>
                    <p>Your registered account details</p>
                </div>
                <div className="settings-icon">
                    <UserRoundIcon />
                </div>
            </div>

            <div className="settings-info-grid">
                <div className="settings-info-item">
                    <label>Full Name</label>
                    <p>{provider?.full_name || "Not available"}</p>
                </div>

                <div className="settings-info-item">
                    <label>Email Address</label>
                    <p>{provider?.email || "Not available"}</p>
                </div>

                <div className="settings-info-item">
                    <label>Phone Number</label>
                    <p>{provider?.phone || "Not available"}</p>
                </div>

                <div className="settings-info-item">
                    <label>Account Status</label>
                    <span className={`settings-status ${
                        provider?.is_active ? "active" : "inactive"
                    }`}>
                        {provider?.is_active ? "Active" : "Inactive"}
                    </span>
                </div>
            </div>
        </div>
    );
}

function UserRoundIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" width="21" height="21">
            <circle cx="12" cy="8" r="4" />
            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
    );
}

export default AccountSettings;