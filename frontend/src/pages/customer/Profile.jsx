import { useEffect, useState } from "react";
import CustomerLayout from "../../components/customer/CustomerLayout";
import ProfileCard from "../../components/customer/my_profile/ProfileCard";
import PersonalDetails from "../../components/customer/my_profile/PersonalDetails";
import api from "../../services/api";
import "../../styles/customer/profile.css";

function Profile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/customer/profile");

                setProfile(response.data.data.profile);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleProfileUpdate = (updatedProfile) => {
        setProfile((currentProfile) => ({
            ...currentProfile,
            ...updatedProfile
        }));
    };

    return (
        <CustomerLayout>
            <div className="customer-profile-page">

                <div className="profile-heading">
                    <h2>My Profile</h2>
                    <p>Manage your personal information.</p>
                </div>

                {loading ? (
                    <p>Loading profile...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : profile ? (
                    <div className="profile-content">

                        <ProfileCard profile={profile} />

                        <PersonalDetails
                            profile={profile}
                            onProfileUpdate={handleProfileUpdate}
                        />

                    </div>
                ) : null}

            </div>
        </CustomerLayout>
    );
}

export default Profile;