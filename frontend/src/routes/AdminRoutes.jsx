import {Routes,Route} from "react-router-dom";
import "../styles/admin/admin.css";

import AdminDashboard from "../pages/admin/AdminDashboard";
import Providers from "../pages/admin/Providers";
import Customers from "../pages/admin/Customers";
import Appointments from "../pages/admin/Appointments";
import Analytics from "../pages/admin/Analytics";
import Categories from "../pages/admin/Categories";
import Settings from "../pages/admin/Settings";

function AdminRoutes(){
    return (
        <Routes>

            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="providers" element={<Providers />} />
            <Route path="customers" element={<Customers />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="categories" element={<Categories />} />
            <Route path="settings" element={<Settings />} />

        </Routes>
    );
}

export default AdminRoutes;
