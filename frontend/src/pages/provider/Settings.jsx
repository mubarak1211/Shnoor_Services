import { useEffect } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import api from "../../services/api";

function Settings(){
    useEffect(() => {
        const fetchSettings = async()=>{
            try {
                const response = await api.get("/provider/settings");
                console.log(response.data);
            } catch (error) {
                console.error("Settings error:", error);
            }
        };
        fetchSettings();
    }, []);

    return (
        <ProviderLayout>
            <h2>Settings</h2>
        </ProviderLayout>
    );
}

export default Settings;
