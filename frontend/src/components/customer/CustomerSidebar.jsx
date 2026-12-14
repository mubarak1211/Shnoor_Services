import {NavLink} from "react-router-dom";
function CustomerSidebar(){
    return (
        <aside className="customer-sidebar">

            <div className="sidebar-brand">
                <h2>SHNOOR</h2>
                <p>SERVICES</p>
                <span>Customer</span>
            </div>
            <nav>
                <NavLink to="/customer/dashboard" className="sidebar-link">
                    Dashboard
                </NavLink>

                <NavLink to="/customer/bookings" className="sidebar-link">
                    My Bookings
                </NavLink>

                <NavLink to="/customer/services" className="sidebar-link">
                    Browse Services
                </NavLink>

                <NavLink to="/customer/book-appointment" className="sidebar-link">
                    Book Appointment
                </NavLink>

                <NavLink to="/customer/profile" className="sidebar-link">
                    My Profile
                </NavLink>

                <NavLink to="/customer/settings" className="sidebar-link">
                    Settings
                </NavLink>
                
            </nav>
            <button className="sidebar-logout" >Logout</button>

        </aside>
    );
}
export default CustomerSidebar;
