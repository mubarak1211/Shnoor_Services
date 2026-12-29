import { Check, X, Clock, Stethoscope } from "lucide-react";

function AppointmentRequestCard({
    appointment,
    onConfirm,
    onReject
}) {
    return (
        <div className="appointment-request-card">
            <div className="appointment-request-top">
                <div className="appointment-customer">
                    <div className="customer-avatar">
                        {appointment.name.charAt(0)}
                    </div>

                    <div>
                        <strong>{appointment.name}</strong>
                        <small>{appointment.email}</small>
                    </div>
                </div>

                <span className="appointment-status pending">
                    Pending
                </span>
            </div>

            <div className="appointment-request-details">
                <div>
                    <Stethoscope size={15} />
                    <span>{appointment.service}</span>
                </div>

                <div>
                    <Clock size={15} />
                    <span>
                        {appointment.date} · {appointment.time}
                    </span>
                </div>
            </div>

            <div className="appointment-request-actions">
                <button
                    className="confirm-btn"
                    type="button"
                    onClick={() => onConfirm(appointment.id)}
                >
                    <Check size={14} />
                    Confirm
                </button>

                <button
                    className="reject-btn"
                    type="button"
                    onClick={() => onReject(appointment.id)}
                >
                    <X size={14} />
                    Reject
                </button>
            </div>
        </div>
    );
}

export default AppointmentRequestCard;