import {Routes,Route} from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";

import AdminRoutes from "./adminRoutes";
import ProviderRoutes from "./ProviderRoutes";
import CustomerRoutes from "./CusomerRoutes";

function AppRoutes(){
    return(
        <Routes>

            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register/>}/>

            <Route path="/customer/*" element={<CustomerRoutes/>}/>
            <Route path="/provider/*" element={<ProviderRoutes/>}/>
            <Route path="/admin/*" element={<AdminRoutes/>}/>

        </Routes>
    )
}

export default AppRoutes;

