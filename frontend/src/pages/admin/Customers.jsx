
import { useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

function Customers() {

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const response = await api.get("/admin/customers");
                console.log(response.data);
            } catch (error) {
                console.error("Customers error:", error);
            }
        };

        fetchCustomers();
    }, []);

    return (
        <AdminLayout>
            <h2>Customers</h2>
        </AdminLayout>
    );
}

export default Customers;
