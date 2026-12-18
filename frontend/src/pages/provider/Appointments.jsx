
import { useEffect } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";

function Appointments(){
    useEffect(()=>{
        const fetchAppointments = async()=>{
            try {
                const response = await api.get("/provider/appointments");
                console.log(response.data);
            } catch (error) {
                console.error("Appointments error:", error);
            }
        };

        fetchAppointments();
    }, []);

    return (
        <ProviderLayout>
            <h2>Appointments</h2>
        </ProviderLayout>
    );
}

export default Appointments;
