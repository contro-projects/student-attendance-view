import { MdPeople, MdCheckCircle, MdCancel, MdTrendingUp } from 'react-icons/md';

export default function StatsBar({ students }) {
  const total    = students.length;
  const present  = students.filter(s => s.attendance >= 75).length;
  const absent   = students.filter(s => s.attendance < 75).length;
  const avg      = total ? Math.round(students.reduce((sum, s) => sum + s.attendance, 0) / total) : 0;

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <div className="stat-icon-wrap indigo"><MdPeople /></div>
        <div>
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Students</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-wrap green"><MdCheckCircle /></div>
        <div>
          <div className="stat-value">{present}</div>
          <div className="stat-label">Good Attendance</div>
          <div className="stat-sub">75% or above</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-wrap red"><MdCancel /></div>
        <div>
          <div className="stat-value">{absent}</div>
          <div className="stat-label">Low Attendance</div>
          <div className="stat-sub">Below 75%</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-wrap yellow"><MdTrendingUp /></div>
        <div>
          <div className="stat-value">{avg}%</div>
          <div className="stat-label">Class Average</div>
        </div>
      </div>
    </div>
  );
}
