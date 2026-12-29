import { MapPin } from "lucide-react";

function AddressInformation({ formData, onChange, readOnly = false }) {
    return (
        <section className="provider-profile-section">
            <div className="provider-profile-section-heading">
                <div className="provider-profile-section-icon">
                    <MapPin size={19} />
                </div>

                <div>
                    <h3>Address Information</h3>
                    <p>Manage your business location details.</p>
                </div>
            </div>

            <div className="provider-profile-fields">
                <div className="provider-profile-field full-width">
                    <label>Street Address</label>
                    <textarea
                        name="address"
                        value={formData.address}
                        onChange={onChange}
                        placeholder="Enter your complete address"
                        rows={3}
                        disabled={readOnly}
                    />
                </div>

                <div className="provider-profile-field">
                    <label>City</label>
                    <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={onChange}
                        placeholder="Enter your city"
                        disabled={readOnly}
                    />
                </div>

                <div className="provider-profile-field">
                    <label>State</label>
                    <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={onChange}
                        placeholder="Enter your state"
                        disabled={readOnly}
                    />
                </div>

                <div className="provider-profile-field">
                    <label>Postal Code</label>
                    <input
                        type="text"
                        name="postal_code"
                        value={formData.postal_code}
                        onChange={onChange}
                        placeholder="Enter postal code"
                        disabled={readOnly}
                    />
                </div>
            </div>
        </section>
    );
}

export default AddressInformation;