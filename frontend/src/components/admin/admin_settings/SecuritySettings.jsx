
import { useState } from "react";
import { LockKeyhole, Save } from "lucide-react";

function SecuritySettings() {
    const [passwords, setPasswords] = useState({
        current_password: "",
        new_password: "",
        confirm_password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setPasswords({
            ...passwords,
            [e.target.name]: e.target.value
        });

        setMessage("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (passwords.new_password !== passwords.confirm_password) {
            setMessage("New password and confirm password do not match.");
            return;
        }

        if (passwords.new_password.length < 8) {
            setMessage("New password must contain at least 8 characters.");
            return;
        }

        setMessage("Password update will be connected to the backend later.");

        setPasswords({
            current_password: "",
            new_password: "",
            confirm_password: ""
        });
    };

    return (
        <div className="settings-card">
            <div className="settings-card-heading">
                <div className="settings-section-icon">
                    <LockKeyhole size={20} />
                </div>

                <div>
                    <h2>Security Settings</h2>
                    <p>Change your administrator account password.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="settings-form-grid">
                    <div className="settings-field full-width">
                        <label>Current Password</label>
                        <input
                            type="password"
                            name="current_password"
                            value={passwords.current_password}
                            onChange={handleChange}
                            placeholder="Enter current password"
                            required
                        />
                    </div>

                    <div className="settings-field">
                        <label>New Password</label>
                        <input
                            type="password"
                            name="new_password"
                            value={passwords.new_password}
                            onChange={handleChange}
                            placeholder="Enter new password"
                            minLength={8}
                            required
                        />
                    </div>

                    <div className="settings-field">
                        <label>Confirm New Password</label>
                        <input
                            type="password"
                            name="confirm_password"
                            value={passwords.confirm_password}
                            onChange={handleChange}
                            placeholder="Confirm new password"
                            minLength={8}
                            required
                        />
                    </div>
                </div>

                {message && (
                    <p className="settings-message">{message}</p>
                )}

                <div className="settings-form-actions">
                    <button type="submit">
                        <Save size={16} />
                        Update Password
                    </button>
                </div>
            </form>
        </div>
    );
}

export default SecuritySettings;
