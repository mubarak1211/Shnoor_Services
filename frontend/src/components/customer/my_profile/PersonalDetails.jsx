import { useState } from "react";
import { Pencil, Save, X } from "lucide-react";
import api from "../../../services/api";

function PersonalDetails({ profile, onProfileUpdate }) {

    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [details, setDetails] = useState({
        full_name: profile.full_name || "",
        email: profile.email || "",
        phone: profile.phone || ""
    });

    const memberSince = profile.registered_at
        ? new Date(profile.registered_at).toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        })
        : "Not available";

    const handleChange = (e) => {
        setDetails({
            ...details,
            [e.target.name]: e.target.value
        });
    };

    const handleCancel = () => {
        setDetails({
            full_name: profile.full_name || "",
            email: profile.email || "",
            phone: profile.phone || ""
        });

        setIsEditing(false);
        setError("");
        setSuccess("");
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const response = await api.put("/customer/profile", details);

            const updatedProfile = response.data.data.profile;

            setDetails({
                full_name: updatedProfile.full_name,
                email: updatedProfile.email,
                phone: updatedProfile.phone
            });

            onProfileUpdate(updatedProfile);

            setIsEditing(false);
            setSuccess("Profile updated successfully.");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="personal-details-card">

            <div className="personal-details-heading">
                <div>
                    <h3>Personal Details</h3>
                    <p>Your personal information and contact details.</p>
                </div>

                {!isEditing ? (
                    <button
                        className="edit-profile-btn"
                        onClick={() => {
                            setSuccess("");
                            setIsEditing(true);
                        }}
                    >
                        <Pencil size={17} />
                        Edit Profile
                    </button>
                ) : (
                    <button
                        className="edit-profile-btn"
                        onClick={handleCancel}
                        disabled={saving}
                    >
                        <X size={17} />
                        Cancel
                    </button>
                )}
            </div>

            <div className="personal-details-list">

                <div className="personal-detail-row">
                    <label>Full Name</label>

                    {isEditing ? (
                        <input
                            name="full_name"
                            value={details.full_name}
                            onChange={handleChange}
                        />
                    ) : (
                        <span>{profile.full_name}</span>
                    )}
                </div>

                <div className="personal-detail-row">
                    <label>Email Address</label>

                    {isEditing ? (
                        <input
                            type="email"
                            name="email"
                            value={details.email}
                            onChange={handleChange}
                        />
                    ) : (
                        <span>{profile.email}</span>
                    )}
                </div>

                <div className="personal-detail-row">
                    <label>Phone Number</label>

                    {isEditing ? (
                        <input
                            type="tel"
                            name="phone"
                            value={details.phone}
                            onChange={handleChange}
                        />
                    ) : (
                        <span>{profile.phone}</span>
                    )}
                </div>

                <div className="personal-detail-row">
                    <label>Member Since</label>
                    <span>{memberSince}</span>
                </div>

            </div>

            {error && (
                <p className="booking-error">{error}</p>
            )}

            {success && (
                <p className="profile-success">{success}</p>
            )}

            {isEditing && (
                <button
                    className="save-profile-btn"
                    onClick={handleSave}
                    disabled={saving}
                >
                    <Save size={17} />
                    {saving ? "Saving..." : "Save Changes"}
                </button>
            )}

        </div>
    );
}

export default PersonalDetails;