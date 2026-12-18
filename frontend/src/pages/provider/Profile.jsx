
import { useEffect } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";

function Profile() {

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/provider/profile");
                console.log(response.data);
            } catch (error) {
                console.error("Profile error:", error);
            }
        };

        fetchProfile();
    }, []);

    return (
        <ProviderLayout>
            <h2>Profile</h2>
        </ProviderLayout>
    );
}

export default Profile;
