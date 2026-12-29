import { UserRound } from "lucide-react";

function PersonalInformation({ formData, onChange, readOnly = false }) {
    return (
        <section className="provider-profile-section">
            <div className="provider-profile-section-heading">
                <div className="provider-profile-section-icon">
                    <UserRound size={19} />
                </div>

                <div>
                    <h3>Personal Information</h3>
                    <p>Manage your personal contact information.</p>
                </div>
            </div>

            <div className="provider-profile-fields">
                <div className="provider-profile-field">
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="full_name"
                        value={formData.full_name}
                        onChange={onChange}
                        placeholder="Enter your full name"
                        disabled={readOnly}
                    />
                </div>

                <div className="provider-profile-field">
                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={onChange}
                        placeholder="Enter your email"
                        disabled={readOnly}
                    />
                </div>

                <div className="provider-profile-field">
                    <label>Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={onChange}
                        placeholder="Enter your phone number"
                        disabled={readOnly}
                    />
                </div>
            </div>
        </section>
    );
}

export default PersonalInformation;