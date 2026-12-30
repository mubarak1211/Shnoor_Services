
import { Activity, CheckCircle2, Clock3 } from "lucide-react";

function ScheduleSummary({ stats }) {
    const todayAppointments = Number(stats?.today_appointments || 0);
    const completed = Number(stats?.today_completed || 0);
    const pending = Number(stats?.today_pending || 0);

    const progress = todayAppointments > 0
        ? Math.min(100, Math.max(0, Math.round((completed / todayAppointments) * 100)))
        : 0;

    return (
        <div className="schedule-summary">
            <div className="performance-card-heading">
                <div className="performance-heading-icon">
                    <Activity size={20} />
                </div>

                <div className="performance-heading-copy">
                    <p>PROVIDER OVERVIEW</p>
                    <h3>Daily performance</h3>
                </div>

                <span className="performance-today-tag">Today</span>
            </div>

            <div className="performance-focus">
                <div className="performance-progress-heading">
                    <div>
                        <p>Completion rate</p>
                        <span>Based on today&apos;s schedule</span>
                    </div>
                    <strong>{progress}%</strong>
                </div>

                <div
                    className="performance-progress-bar"
                    role="progressbar"
                    aria-label="Today's appointment completion rate"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow={progress}
                >
                    <div
                        className="performance-progress-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>

            </div>

            <div className="provider-performance-stats">
                <div className="provider-performance-stat completed">
                    <div className="provider-performance-stat-icon">
                        <CheckCircle2 size={18} />
                    </div>
                    <div>
                        <strong>{completed}</strong>
                        <span>Completed</span>
                    </div>
                </div>

                <div className="provider-performance-stat pending">
                    <div className="provider-performance-stat-icon">
                        <Clock3 size={18} />
                    </div>
                    <div>
                        <strong>{pending}</strong>
                        <span>Pending</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ScheduleSummary;
