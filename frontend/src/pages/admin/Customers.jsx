import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

import CustomersHeading from "../../components/admin/admin_customers/CustomersHeading";
import CustomersStats from "../../components/admin/admin_customers/CustomersStats";
import CustomersTable from "../../components/admin/admin_customers/CustomersTable";

import "../../styles/admin/adminCustomers.css";

function Customers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const response = await api.get("/admin/customers");

                if (response.data.success) {
                    setCustomers(response.data.customers);
                }
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load customers"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCustomers();
    }, []);

    const handleCustomerStatus = async (id, isActive) => {
        const previousCustomers = customers;

        setCustomers((prev) =>
            prev.map((customer) =>
                customer.id === id
                    ? { ...customer, is_active: isActive }
                    : customer
            )
        );

        try {
            const response = await api.patch(
                `/admin/customers/${id}/status`,
                { is_active: isActive }
            );

            if (response.data.success) {
                setCustomers((prev) =>
                    prev.map((customer) =>
                        customer.id === id
                            ? response.data.customer
                            : customer
                    )
                );
            }
        } catch (error) {
            setCustomers(previousCustomers);

            alert(
                error.response?.data?.message ||
                "Failed to update customer status"
            );
        }
    };

    return (
        <AdminLayout>
            <div className="admin-customers">
                <CustomersHeading />

                {loading ? (
                    <div className="customers-message">
                        Loading customers...
                    </div>
                ) : error ? (
                    <div className="customers-message error">
                        {error}
                    </div>
                ) : (
                    <>
                        <CustomersStats customers={customers} />

                        <CustomersTable
                            customers={customers}
                            onUpdateStatus={handleCustomerStatus}
                        />
                    </>
                )}
            </div>
        </AdminLayout>
    );
}

export default Customers;