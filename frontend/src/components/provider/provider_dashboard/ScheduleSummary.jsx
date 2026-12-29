
import { CalendarDays, Clock } from "lucide-react";

function ScheduleSummary({ stats }) {
    const todayAppointments = Number(stats?.today_appointments || 0);
    const upcomingAppointments = Number(stats?.upcoming_appointments || 0);
    const completed = Number(stats?.today_completed || 0);
    const pending = Number(stats?.today_pending || 0);

    const progress = todayAppointments > 0
        ? Math.round((completed / todayAppointments) * 100)
        : 0;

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
                        <h3>{todayAppointments}</h3>
                        <p>Today's Appointments</p>
                    </div>
                </div>

                <div className="summary-item">
                    <div className="summary-icon blue">
                        <Clock size={19} />
                    </div>

                    <div>
                        <h3>{upcomingAppointments}</h3>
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
                        <h3>{completed}</h3>
                        <p>Completed</p>
                    </div>

                    <div>
                        <h3>{pending}</h3>
                        <p>Pending</p>
                    </div>
                </div>

                <div className="performance-progress">
                    <div className="performance-progress-heading">
                        <p>Today's Progress</p>
                        <span>{progress}%</span>
                    </div>

                    <div className="performance-progress-bar">
                        <div
                            className="performance-progress-fill"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>

                    <p className="performance-caption">
                        {completed} out of {todayAppointments} appointments completed
                    </p>
                </div>
            </div>
        </div>
    );
}

export default ScheduleSummary;
