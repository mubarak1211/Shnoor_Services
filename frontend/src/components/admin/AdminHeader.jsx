
function AdminHeader() {
    return (
        <header className="admin-header">

            <div className="header-title">
                <h2>Admin Dashboard</h2>
                <p>Welcome back, Admin!</p>
            </div>
            <div className="admin-header-right">
                <input
                    type="text"
                    placeholder="Search anything..."
                    className="admin-search"
                />
                <button className="admin-notification">
                    Notifications
                </button>
                <div className="admin-user">
                    <div className="admin-avatar">A</div>
                    <div>
                        <h4>Admin</h4>
                        <p>Super Admin</p>
                    </div>
                </div>

            </div>

        </header>
    );
}

export default AdminHeader;
