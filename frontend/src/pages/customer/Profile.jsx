
import { useEffect } from "react";
import CustomerLayout from "../../components/customer/customerLayout";
import api from "../../services/api";

function Profile() {

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/customer/profile");
                console.log(response.data);
            } catch (error) {
                console.error("Profile error:", error);
            }
        };

        fetchProfile();
    }, []);

    return (
        <CustomerLayout>
            <h2>Profile</h2>
        </CustomerLayout>
    );
}

export default Profile;
