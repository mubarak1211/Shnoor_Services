import AdminLayout from "../../components/admin/AdminLayout";

import SettingsHeading from "../../components/admin/admin_settings/SettingsHeading";
import ProfileSettings from "../../components/admin/admin_settings/ProfileSettings";
import SecuritySettings from "../../components/admin/admin_settings/SecuritySettings";
import PlatformSettings from "../../components/admin/admin_settings/PlatformSettings";

import "../../styles/admin/adminSettings.css";

function Settings() {
    return (
        <AdminLayout>
            <div className="admin-settings">
                <SettingsHeading />

                <div className="settings-content">
                    <ProfileSettings />
                    <SecuritySettings />
                    <PlatformSettings />
                </div>
            </div>
        </AdminLayout>
    );
}

export default Settings;