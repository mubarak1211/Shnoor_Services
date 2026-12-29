import { useEffect, useState } from "react";
import { Save, Pencil, X, LoaderCircle } from "lucide-react";

import ProviderLayout from "../../components/provider/ProviderLayout";
import ProfileHeader from "../../components/provider/myprofile/ProfileHeader";
import PersonalInformation from "../../components/provider/myprofile/PersonalInformation";
import BusinessInformation from "../../components/provider/myprofile/BusinessInformation";
import AddressInformation from "../../components/provider/myprofile/AddressInformation";

import api from "../../services/api";
import "../../styles/provider/myprofile.css";

const initialFormData = {
    full_name: "",
    email: "",
    phone: "",
    business_name: "",
    category_name: "",
    description: "",
    address: "",
    city: "",
    state: "",
    postal_code: ""
};

function MyProfile() {
    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState(initialFormData);
    const [originalData, setOriginalData] = useState(initialFormData);

    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/provider/profile");

            const provider = response.data.data.provider;

            const updatedData = {
                full_name: provider.full_name || "",
                email: provider.email || "",
                phone: provider.phone || "",
                business_name: provider.business_name || "",
                category_name: provider.category_name || "",
                description: provider.description || "",
                address: provider.address || "",
                city: provider.city || "",
                state: provider.state || "",
                postal_code: provider.postal_code || ""
            };

            setProfile(provider);
            setFormData(updatedData);
            setOriginalData(updatedData);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your profile. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleCancel = () => {
        setFormData(originalData);
        setIsEditing(false);
        setError("");
        setSuccess("");
    };

    const handleSave = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (
            !formData.full_name.trim() ||
            !formData.email.trim() ||
            !formData.phone.trim()
        ) {
            setError("Please fill in all required personal information.");
            return;
        }

        try {
            setSaving(true);

            const response = await api.put("/provider/profile", {
                full_name: formData.full_name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                business_name: formData.business_name.trim(),
                description: formData.description.trim(),
                address: formData.address.trim(),
                city: formData.city.trim(),
                state: formData.state.trim(),
                postal_code: formData.postal_code.trim()
            });

            const provider = response.data.data.provider;

            const updatedData = {
                full_name: provider.full_name || "",
                email: provider.email || "",
                phone: provider.phone || "",
                business_name: provider.business_name || "",
                category_name: provider.category_name || "",
                description: provider.description || "",
                address: provider.address || "",
                city: provider.city || "",
                state: provider.state || "",
                postal_code: provider.postal_code || ""
            };

            setProfile(provider);
            setFormData(updatedData);
            setOriginalData(updatedData);
            setIsEditing(false);
            setSuccess("Your profile has been updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update your profile. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <ProviderLayout>
            <div className="provider-profile-page">
                <div className="provider-profile-page-heading">
                    <div>
                        <h1>My Profile</h1>
                        <p>View and manage your personal and business information.</p>
                    </div>

                    {!loading && profile && (
                        <div className="provider-profile-actions">
                            {isEditing ? (
                                <>
                                    <button
                                        type="button"
                                        className="profile-cancel-btn"
                                        onClick={handleCancel}
                                        disabled={saving}
                                    >
                                        <X size={17} />
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        form="provider-profile-form"
                                        className="profile-save-btn"
                                        disabled={saving}
                                    >
                                        {saving ? (
                                            <LoaderCircle size={17} className="profile-spinner" />
                                        ) : (
                                            <Save size={17} />
                                        )}
                                        {saving ? "Saving..." : "Save Changes"}
                                    </button>
                                </>
                            ) : (
                                <button
                                    type="button"
                                    className="profile-edit-btn"
                                    onClick={() => {
                                        setIsEditing(true);
                                        setSuccess("");
                                        setError("");
                                    }}
                                >
                                    <Pencil size={17} />
                                    Edit Profile
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {error && (
                    <div className="provider-profile-alert error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="provider-profile-alert success">
                        {success}
                    </div>
                )}

                {loading ? (
                    <div className="provider-profile-loading">
                        <LoaderCircle size={28} className="profile-spinner" />
                        <p>Loading your profile...</p>
                    </div>
                ) : profile ? (
                    <>
                        <ProfileHeader provider={profile} />

                        <form
                            id="provider-profile-form"
                            onSubmit={handleSave}
                        >
                            <PersonalInformation
                                formData={formData}
                                onChange={handleChange}
                                readOnly={!isEditing}
                            />

                            <BusinessInformation
                                formData={formData}
                                onChange={handleChange}
                                readOnly={!isEditing}
                            />

                            <AddressInformation
                                formData={formData}
                                onChange={handleChange}
                                readOnly={!isEditing}
                            />
                        </form>
                    </>
                ) : (
                    <div className="provider-profile-empty">
                        <h3>Profile unavailable</h3>
                        <p>We couldn't find your provider profile.</p>

                        <button
                            type="button"
                            className="profile-edit-btn"
                            onClick={fetchProfile}
                        >
                            Try Again
                        </button>
                    </div>
                )}
            </div>
        </ProviderLayout>
    );
}

export default MyProfile;