
import { useEffect } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";

function Availability() {

    useEffect(() => {
        const fetchAvailability = async () => {
            try {
                const response = await api.get("/provider/availability");
                console.log(response.data);
            } catch (error) {
                console.error("Availability error:", error);
            }
        };

        fetchAvailability();
    }, []);

    return (
        <ProviderLayout>
            <h2>Availability</h2>
        </ProviderLayout>
    );
}

export default Availability;
