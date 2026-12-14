import {NavLink} from "react-router-dom";
function ProviderSidebar() {
    return (
        <aside className="provider-sidebar">
            <div className="sidebar-brand">
                <h2>SHNOOR</h2>
                <p>SERVICES</p>
                <span>Service Provider</span>
            </div>

            <nav>
                <NavLink to="/provider/dashboard" className="sidebar-link">
                    Dashboard
                </NavLink>

                <NavLink to="/provider/schedule" className="sidebar-link">
                    My Schedule
                </NavLink>

                <NavLink to="/provider/appointments" className="sidebar-link">
                    Appointments
                </NavLink>

                <NavLink to="/provider/availability" className="sidebar-link">
                    Availability
                </NavLink>

                <NavLink to="/provider/profile" className="sidebar-link">
                    My Profile
                </NavLink>

                <NavLink to="/provider/settings" className="sidebar-link">
                    Settings
                </NavLink>
            </nav>
            <button className="sidebar-logout" >Logout</button>

        </aside>
    );
}

export default ProviderSidebar;