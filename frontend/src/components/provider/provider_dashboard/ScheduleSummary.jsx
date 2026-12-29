
import { CalendarDays, Clock } from "lucide-react";

function ScheduleSummary() {
    return (
        <div className="schedule-summary">

            <div className="summary-illustration">
                <CalendarDays size={85} strokeWidth={1.3} />
                <Clock size={34} className="summary-clock" />
            </div>

            <div className="summary-info">
                <div className="summary-item">
                    <div className="summary-icon purple">
                        <CalendarDays size={19} />
                    </div>

                    <div>
                        <h3>3</h3>
                        <p>Today's Appointments</p>
                    </div>
                </div>

                <div className="summary-item">
                    <div className="summary-icon blue">
                        <Clock size={19} />
                    </div>

                    <div>
                        <h3>5</h3>
                        <p>Upcoming Appointments</p>
                    </div>
                </div>
            </div>

            <div className="daily-performance">
                <div className="performance-heading">
                    <h4>Daily Performance</h4>
                    <span>Today</span>
                </div>

                <div className="performance-stats">
                    <div>
                        <h3>6</h3>
                        <p>Completed</p>
                    </div>

                    <div>
                        <h3>3</h3>
                        <p>Pending</p>
                    </div>
                </div>

                <div className="performance-progress">
                    <div className="performance-progress-heading">
                        <p>Today's Progress</p>
                        <span>67%</span>
                    </div>

                    <div className="performance-progress-bar">
                        <div className="performance-progress-fill"></div>
                    </div>

                    <p className="performance-caption">
                        6 out of 9 appointments completed
                    </p>
                </div>
            </div>

        </div>
    );
}

export default ScheduleSummary;
