import {Routes,Route} from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";

import AdminRoutes from "./adminRoutes";
import ProviderRoutes from "./ProviderRoutes";
import CustomerRoutes from "./CusomerRoutes";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
    return (
        <Routes>

            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/register" element={<Register />} />

            <Route element={<ProtectedRoute allowedRole="3" />}>
                <Route path="/customer/*" element={<CustomerRoutes />} />
            </Route>

            <Route element={<ProtectedRoute allowedRole="2" />}>
                <Route path="/provider/*" element={<ProviderRoutes />} />
            </Route>

            <Route element={<ProtectedRoute allowedRole="1" />}>
                <Route path="/admin/*" element={<AdminRoutes />} />
            </Route>

        </Routes>
    );
}

export default AppRoutes;
