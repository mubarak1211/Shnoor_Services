
import { useEffect } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";

function MySchedule() {

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const response = await api.get("/provider/schedule");
                console.log(response.data);
            } catch (error) {
                console.error("Schedule error:", error);
            }
        };

        fetchSchedule();
    }, []);

    return (
        <ProviderLayout>
            <h2>My Schedule</h2>
        </ProviderLayout>
    );
}

export default MySchedule;
