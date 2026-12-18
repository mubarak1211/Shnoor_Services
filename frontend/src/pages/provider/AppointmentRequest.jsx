import { useEffect } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";

function AppointmentRequest(){
    useEffect(() => {
        const fetchRequests = async()=>{
            try {
                const response = await api.get("/provider/appointments");
                console.log(response.data);
            } catch(error){
                console.error("Appointment Requests error:", error);
            }
        };

        fetchRequests();
    }, []);

    return (
        <ProviderLayout>
            <h2>Appointment Requests</h2>
        </ProviderLayout>
    );
}

export default AppointmentRequest;
