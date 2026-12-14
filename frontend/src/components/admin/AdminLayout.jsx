import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import "../../styles/admin.css";

function AdminLayout({ children }){
    return (
        <div className="admin-layout">

            <AdminSidebar />
            <div className="admin-main">
                
                <AdminHeader />

                <main className="admin-content">
                    {children}
                </main>

            </div>
        </div>
    );
}

export default AdminLayout;
