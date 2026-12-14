import { NavLink } from "react-router-dom";

function AdminSidebar(){
    return (
        <aside className="admin-sidebar">
            <div className="sidebar-brand">
                <h2>SHNOOR</h2>
                <p>SERVICES</p>
                <span>Admin Panel</span>
            </div>
            <nav>
                <NavLink to="/admin/dashboard" className="sidebar-link">
                    Dashboard
                </NavLink>

                <NavLink to="/admin/providers" className="sidebar-link">
                    Service Providers
                </NavLink>

                <NavLink to="/admin/customers" className="sidebar-link">
                    Customers
                </NavLink>

                <NavLink to="/admin/appointments" className="sidebar-link">
                    Appointments
                </NavLink>

                <NavLink to="/admin/analytics" className="sidebar-link">
                    Analytics
                </NavLink>

                <NavLink to="/admin/commissions" className="sidebar-link">
                    Commissions
                </NavLink>

                <NavLink to="/admin/settings" className="sidebar-link">
                    Settings
                </NavLink>
            </nav>
            <button className="sidebar-logout">
                Logout
            </button>

        </aside>
    );
}

export default AdminSidebar;
