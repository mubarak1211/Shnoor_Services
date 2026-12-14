function ProviderHeader(){
    return (
        <header className="provider-header">
            <div className="header-title">
                <h2>Service Provider Dashboard</h2>
                <p>Welcome back, Service Provider !</p>
            </div>
            <div className="header-right">

                <button className="notification-btn">
                    Notifications
                </button>

                <div className="provider-user">
                    <div className="user-avatar">P</div>
                    <div>
                        <h4>Provider</h4>
                        <p>Service Provider</p>
                    </div>
                </div>
            </div>

        </header>
    );
}

export default ProviderHeader;