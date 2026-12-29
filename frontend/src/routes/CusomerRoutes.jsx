import {Routes,Route} from "react-router-dom"
import "../styles/customer/customer.css"

import BookAppointment from "../pages/customer/BookAppointments";
import BrowseServices from "../pages/customer/BrowseServices";
import CustomerDashboard from "../pages/customer/CustomerDashboard";
import MyBookings from "../pages/customer/MyBookings";
import Profile from "../pages/customer/Profile";
import Settings from "../pages/customer/Settings";

function CustomerRoutes(){
    return (
        <Routes>
            <Route path="/dashboard" element={<CustomerDashboard />} />
            <Route path="/bookings" element={<MyBookings />} />
            <Route path="/services" element={<BrowseServices />} />
            <Route path="/book-appointment" element={<BookAppointment />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />

        </Routes>
    );
}

export default CustomerRoutes;
