import { useState } from "react";
import { Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import api from "../../../services/api";

function SecuritySettings() {
    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [showPasswords, setShowPasswords] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({
        type: "",
        text: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: "", text: "" });

        if (
            !formData.currentPassword ||
            !formData.newPassword ||
            !formData.confirmPassword
        ) {
            setMessage({
                type: "error",
                text: "Please fill in all password fields."
            });
            return;
        }

        if (formData.newPassword.length < 8) {
            setMessage({
                type: "error",
                text: "New password must contain at least 8 characters."
            });
            return;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            setMessage({
                type: "error",
                text: "New password and confirm password do not match."
            });
            return;
        }

        if (formData.currentPassword === formData.newPassword) {
            setMessage({
                type: "error",
                text: "New password must be different from current password."
            });
            return;
        }

        try {
            setLoading(true);

            const response = await api.put("/auth/change-password", {
                currentPassword: formData.currentPassword,
                newPassword: formData.newPassword
            });

            setMessage({
                type: "success",
                text: response.data.message || "Password updated successfully."
            });

            setFormData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

        } catch (error) {
            setMessage({
                type: "error",
                text: error.response?.data?.message ||
                    "Unable to update password. Please try again."
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="settings-card">
            <div className="settings-card-header">
                <div>
                    <h3>Security</h3>
                    <p>Keep your account secure by updating your password.</p>
                </div>

                <div className="settings-icon">
                    <ShieldCheck size={21} />
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="settings-password-fields">

                    <div className="settings-field">
                        <label>Current Password</label>
                        <div className="password-input-wrapper">
                            <Lock size={17} />
                            <input
                                type={showPasswords ? "text" : "password"}
                                name="currentPassword"
                                value={formData.currentPassword}
                                onChange={handleChange}
                                placeholder="Enter current password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPasswords(!showPasswords)}
                            >
                                {showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <div className="settings-field">
                        <label>New Password</label>
                        <div className="password-input-wrapper">
                            <Lock size={17} />
                            <input
                                type={showPasswords ? "text" : "password"}
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleChange}
                                placeholder="Enter new password"
                            />
                        </div>
                    </div>

                    <div className="settings-field">
                        <label>Confirm New Password</label>
                        <div className="password-input-wrapper">
                            <Lock size={17} />
                            <input
                                type={showPasswords ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm new password"
                            />
                        </div>
                    </div>

                </div>

                {message.text && (
                    <div className={`settings-message ${message.type}`}>
                        {message.text}
                    </div>
                )}

                <button
                    type="submit"
                    className="settings-save-btn"
                    disabled={loading}
                >
                    {loading ? "Updating..." : "Update Password"}
                </button>
            </form>
        </div>
    );
}

export default SecuritySettings;