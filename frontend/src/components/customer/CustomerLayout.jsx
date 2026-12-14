import CustomerSidebar from "./customerSidebar";
import CustomerHeader from "./customerHeader";
function CustomerLayout({children}){

    return(
        <div className="customer-layout">
            <CustomerSidebar />
            <div className="customer-main">
                <CustomerHeader />
                <main className="customer-content">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default CustomerLayout;
