import {Routes,Route} from "react-router-dom";

import AdminRoutes from "./AdminRoutes";
import ProviderRoutes from "./ProviderRoutes";
import CustomerRoutes from "./CusomerRoutes";

import ProtectedRoute from "./ProtectedRoute";

import LandingPage from "../pages/LandingPage";
import CustomerRegister from "../pages/CustomerRegister";
import ProviderRegister from "../pages/ProviderRegister";
import Login from "../pages/Login";



function AppRoutes() {
    return (
        <Routes>

            <Route path="/" element={<LandingPage />}/>

            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/customer/register" element={<CustomerRegister />} />
            <Route path="/auth/provider/register" element={<ProviderRegister />} />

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
