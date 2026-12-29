import { ChevronRight, ArrowRight } from "lucide-react";

const appointments = [
    {
        time: "09:00 AM",
        customer: "Sneha Kapoor",
        service: "Consultation",
        status: "Confirmed"
    },
    {
        time: "11:00 AM",
        customer: "Rohan Das",
        service: "Follow-up",
        status: "Pending"
    },
    {
        time: "04:00 PM",
        customer: "Arjun Mehta",
        service: "Consultation",
        status: "Confirmed"
    },
    {
        time: "05:00 PM",
        customer: "Meera Iyer",
        service: "Consultation",
        status: "Confirmed"
    },
    {
        time: "05:30 PM",
        customer: "Vikram Singh",
        service: "Follow-up",
        status: "Pending"
    },
    {
        time: "06:00 PM",
        customer: "Ananya Rao",
        service: "Consultation",
        status: "Confirmed"
    }
];

function TodaySchedule() {
    return (
        <div className="provider-schedule-card">

            <div className="provider-schedule-heading">
                <div>
                    <h3>Today's Schedule</h3>
                    <p>Dec 18, 2026 · Friday</p>
                </div>

                <button className="schedule-view-btn">
                    View Schedule
                    <ArrowRight size={15} />
                </button>
            </div>

            <div className="provider-schedule-list">

                {appointments.map((item, index) => (
                    <div className="provider-schedule-item" key={index}>

                        <span className="schedule-time">
                            {item.time}
                        </span>

                        <div className="schedule-customer">
                            <h4>{item.customer}</h4>
                            <p>{item.service}</p>
                        </div>

                        <span
                            className={`schedule-status ${item.status.toLowerCase()}`}
                        >
                            {item.status}
                        </span>

                        <ChevronRight
                            size={17}
                            className="schedule-arrow"
                        />

                    </div>
                ))}

            </div>

        </div>
    );
}

export default TodaySchedule;