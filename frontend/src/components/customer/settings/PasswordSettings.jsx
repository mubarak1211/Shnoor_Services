import { useState } from "react";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import api from "../../../services/api";

function PasswordSettings() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handlePasswordUpdate = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (newPassword.length < 8) {
            setError("New password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("New password and confirm password do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.put("/customer/password", {
                currentPassword,
                newPassword
            });

            setSuccess(response.data.message);

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="settings-card">

            <div className="settings-card-heading">
                <div className="settings-icon">
                    <LockKeyhole size={20} />
                </div>

                <div>
                    <h3>Password & Security</h3>
                    <p>Keep your account secure with a strong password.</p>
                </div>
            </div>

            <form className="password-form" onSubmit={handlePasswordUpdate}>

                <div className="password-field">
                    <label>Current Password</label>
                    <input
                        type="password"
                        placeholder="Enter current password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="password-field">
                    <label>New Password</label>
                    <input
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        minLength={8}
                        required
                    />
                </div>

                <div className="password-field">
                    <label>Confirm New Password</label>
                    <input
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        minLength={8}
                        required
                    />
                </div>

                <div className="password-hint">
                    <ShieldCheck size={17} />
                    <span>Choose a strong password to protect your account.</span>
                </div>

                {error && <p className="settings-error">{error}</p>}

                {success && <p className="settings-success">{success}</p>}

                <button
                    type="submit"
                    className="update-password-btn"
                    disabled={loading}
                >
                    {loading ? "Updating..." : "Update Password"}
                </button>

            </form>

        </div>
    );
}

export default PasswordSettings;