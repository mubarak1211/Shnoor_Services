import {Routes,Route} from "react-router-dom";
import "../styles/provider/provider.css"

import ProviderDashboard from "../pages/provider/ProviderDashboard";
import MySchedule from "../pages/provider/MySchedule";
import Appointments from "../pages/provider/Appointments";
import Availability from "../pages/provider/Availability";
import MyProfile from "../pages/provider/MyProfile";
import Settings from "../pages/provider/Settings";
import Reviews from "../pages/provider/Reviews";

function ProviderRoutes(){
    return (
        <Routes>
            <Route path="/dashboard" element={<ProviderDashboard />} />
            <Route path="/schedule" element={<MySchedule />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/availability" element={<Availability />} />
            <Route path="/profile" element={<MyProfile />} />
            <Route path="/settings" element={<Settings />} />
        </Routes>
    );
}

export default ProviderRoutes;
