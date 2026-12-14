import ProviderSidebar from "./ProviderSidebar";
import ProviderHeader from "./ProviderHeader";

function ProviderLayout({children}){
    return (
        <div className="provider-dashboard">
            <ProviderSidebar />
            <div className="provider-content">
                <ProviderHeader />

                <main className="dashboard-main">
                    {children}
                </main>

            </div>
        </div>
    );
}

export default ProviderLayout;