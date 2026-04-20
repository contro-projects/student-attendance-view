import { FiX, FiMail, FiPhone, FiGlobe, FiMapPin, FiBriefcase } from 'react-icons/fi';
import { getColorKey, getStatus, getInitials, getAvatarClass } from '../utils/helpers';

export default function StudentDetail({ student, onClose }) {
  const color  = getColorKey(student.attendance);
  const status = getStatus(student.attendance);

  return (
    <div className="detail-card">
      {/* Header */}
      <div className="detail-header">
        <button className="detail-close" onClick={onClose} title="Close"><FiX size={14} /></button>

        <div className={`detail-avatar ${getAvatarClass(student.id)}`}>
          {getInitials(student.name)}
        </div>

        <div className="detail-name">{student.name}</div>
        <div className="detail-username">@{student.username}</div>

        <div className="detail-attendance">
          <div className={`attendance-big ${color}`}>{student.attendance}%</div>
          <div className="attendance-big-label">Attendance Rate</div>
        </div>

        <span className={`badge ${status.toLowerCase()}`} style={{ marginTop: 4 }}>
          <span className="badge-dot" />
          {status}
        </span>
      </div>

      {/* Progress bar */}
      <div className="detail-progress-wrap" style={{ paddingTop: 16 }}>
        <div className="detail-progress-bg">
          <div
            className={`detail-progress-fill ${color}`}
            style={{ width: `${student.attendance}%` }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-faint)', marginTop: 4 }}>
          <span>0%</span>
          <span style={{ color: color === 'green' ? 'var(--green)' : 'var(--red)', fontWeight: 600 }}>
            {student.attendance >= 75 ? 'Meets requirement' : 'Below requirement (75%)'}
          </span>
          <span>100%</span>
        </div>
      </div>

      {/* Info rows */}
      <div className="detail-info">
        <div className="info-row">
          <FiMail className="info-icon" />
          <div>
            <div className="info-label">Email</div>
            <div className="info-value">{student.email}</div>
          </div>
        </div>

        <div className="info-row">
          <FiPhone className="info-icon" />
          <div>
            <div className="info-label">Phone</div>
            <div className="info-value">{student.phone}</div>
          </div>
        </div>

        <div className="info-row">
          <FiMapPin className="info-icon" />
          <div>
            <div className="info-label">City</div>
            <div className="info-value">{student.address?.city || 'N/A'}</div>
          </div>
        </div>

        <div className="info-row">
          <FiBriefcase className="info-icon" />
          <div>
            <div className="info-label">Company</div>
            <div className="info-value">{student.company?.name || 'N/A'}</div>
          </div>
        </div>

        <div className="info-row">
          <FiGlobe className="info-icon" />
          <div>
            <div className="info-label">Website</div>
            <div className="info-value">{student.website || 'N/A'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
