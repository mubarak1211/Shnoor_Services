import { BriefcaseBusiness } from "lucide-react";

function BusinessInformation({ formData, onChange, readOnly = false }) {
    return (
        <section className="provider-profile-section">
            <div className="provider-profile-section-heading">
                <div className="provider-profile-section-icon">
                    <BriefcaseBusiness size={19} />
                </div>

                <div>
                    <h3>Business Information</h3>
                    <p>Manage your business details and description.</p>
                </div>
            </div>

            <div className="provider-profile-fields">
                <div className="provider-profile-field">
                    <label>Business Name</label>
                    <input
                        type="text"
                        name="business_name"
                        value={formData.business_name}
                        onChange={onChange}
                        placeholder="Enter your business name"
                        disabled={readOnly}
                    />
                </div>

                <div className="provider-profile-field">
                    <label>Service Category</label>
                    <input
                        type="text"
                        value={formData.category_name}
                        disabled
                    />
                    <small>
                        Your service category is managed by the administrator.
                    </small>
                </div>

                <div className="provider-profile-field full-width">
                    <label>Business Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={onChange}
                        placeholder="Describe your business and services"
                        rows={4}
                        disabled={readOnly}
                    />
                </div>
            </div>
        </section>
    );
}

export default BusinessInformation;