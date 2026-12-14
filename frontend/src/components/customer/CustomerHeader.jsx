function CustomerHeader() {
    return (
        <header className="customer-header">
            <div className="header-title">
                <h2>Customer Dashboard</h2>
                <p>Welcome back, Customer!</p>
            </div>
            <div className="header-right">
                <input type="text" placeholder="Search services or providers..."/>
                <button className="notification-btn">Notifications</button>
                <div className="customer-user">
                    <div className="user-avatar">C</div>
                    <div>
                        <h4>Customer</h4>
                        <p>Customer</p>
                    </div>
                </div>
            </div>

        </header>
    );
}

export default CustomerHeader;
