import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

import ProvidersHeading from "../../components/admin/admin_providers/ProvidersHeading";
import ProvidersStats from "../../components/admin/admin_providers/ProvidersStats";
import ProvidersTable from "../../components/admin/admin_providers/ProvidersTable";

import "../../styles/admin/adminProviders.css";

function Providers() {
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProviders = async () => {
            try {
                const response = await api.get("/admin/providers");

                if (response.data.success) {
                    setProviders(response.data.providers);
                }
            } catch (error) {
                console.error("Providers error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProviders();
    }, []);

    return (
        <AdminLayout>
            <div className="admin-providers">
                <ProvidersHeading />

                {loading ? (
                    <p>Loading providers...</p>
                ) : (
                    <>
                        <ProvidersStats providers={providers} />

                        <ProvidersTable
                            providers={providers}
                            setProviders={setProviders}
                        />
                    </>
                )}
            </div>
        </AdminLayout>
    );
}

export default Providers;