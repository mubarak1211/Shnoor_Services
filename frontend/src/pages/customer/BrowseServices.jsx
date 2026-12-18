
import { useEffect } from "react";
import CustomerLayout from "../../components/customer/customerLayout";
import api from "../../services/api";

function BrowseServices() {

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await api.get("/customer/services");
                console.log(response.data);
            } catch (error) {
                console.error("Browse Services error:", error);
            }
        };

        fetchServices();
    }, []);

    return (
        <CustomerLayout>
            <h2>Browse Services</h2>
        </CustomerLayout>
    );
}

export default BrowseServices;
