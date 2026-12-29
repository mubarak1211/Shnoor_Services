import { UserRound, Mail, ShieldCheck } from "lucide-react";

function AccountSettings({ settings }) {
    const accountStatus = settings?.is_active ? "Active" : "Inactive";

    return (
        <div className="settings-card">

            <div className="settings-card-heading">
                <div className="settings-icon">
                    <UserRound size={20} />
                </div>

                <div>
                    <h3>Account Information</h3>
                    <p>Your account details and status.</p>
                </div>
            </div>

            <div className="settings-info-list">

                <div className="settings-info-row">
                    <div>
                        <Mail size={17} />
                        <span>Email Address</span>
                    </div>
                    <strong>{settings?.email || "Not available"}</strong>
                </div>

                <div className="settings-info-row">
                    <div>
                        <UserRound size={17} />
                        <span>Account Type</span>
                    </div>
                    <strong>{settings?.role_name || "Customer"}</strong>
                </div>

                <div className="settings-info-row">
                    <div>
                        <ShieldCheck size={17} />
                        <span>Account Status</span>
                    </div>

                    <span className="account-status">
                        {accountStatus}
                    </span>
                </div>

            </div>

        </div>
    );
}

export default AccountSettings;