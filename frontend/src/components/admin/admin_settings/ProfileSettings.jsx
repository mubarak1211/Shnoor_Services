
import { useState } from "react";
import { User, Save } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

function ProfileSettings() {
    const { user } = useAuth();

    const [profile, setProfile] = useState({
        full_name: user?.full_name || "",
        email: user?.email || "",
        phone: user?.phone || ""
    });

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Profile update will be connected to the backend later.");
    };

    return (
        <div className="settings-card">
            <div className="settings-card-heading">
                <div className="settings-section-icon">
                    <User size={20} />
                </div>

                <div>
                    <h2>Profile Information</h2>
                    <p>Manage your administrator account details.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="settings-form-grid">
                    <div className="settings-field">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="full_name"
                            value={profile.full_name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                        />
                    </div>

                    <div className="settings-field">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={profile.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="settings-field">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            value={profile.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                        />
                    </div>

                    <div className="settings-field">
                        <label>Account Role</label>
                        <input
                            type="text"
                            value="Administrator"
                            disabled
                        />
                    </div>
                </div>

                <div className="settings-form-actions">
                    <button type="submit">
                        <Save size={16} />
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
}

export default ProfileSettings;
