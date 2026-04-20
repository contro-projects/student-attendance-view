import { getStatus, getColorKey, getInitials, getAvatarClass } from '../utils/helpers';

function StudentRow({ student, index, isSelected, onClick }) {
  const color  = getColorKey(student.attendance);
  const status = getStatus(student.attendance);
  const isLow  = student.attendance < 75;

  return (
    <div
      className={`student-row${isSelected ? ' selected' : ''}${isLow && !isSelected ? ' low-highlight' : ''}`}
      onClick={() => onClick(student)}
      role="row"
      aria-selected={isSelected}
    >
      {/* # */}
      <div className="row-num">{index + 1}</div>

      {/* Name */}
      <div className="student-name-cell">
        <div className={`avatar ${getAvatarClass(student.id)}`}>
          {getInitials(student.name)}
        </div>
        <div>
          <div className="student-name">{student.name}</div>
          <div className="student-username">@{student.username}</div>
        </div>
      </div>

      {/* Attendance bar */}
      <div className="progress-wrap">
        <div className="progress-bar-bg">
          <div
            className={`progress-bar-fill ${color}`}
            style={{ width: `${student.attendance}%` }}
          />
        </div>
        <span className={`pct-label ${color}`}>{student.attendance}%</span>
      </div>

      {/* Status badge */}
      <div className="col-status">
        <span className={`badge ${status.toLowerCase()}`}>
          <span className="badge-dot" />
          {status}
        </span>
      </div>

      {/* Email — hidden on small screens via CSS */}
      <div className="col-email" style={{ fontSize: 12, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {student.email}
      </div>
    </div>
  );
}

export default function StudentList({ students, selectedStudent, onSelect }) {
  return (
    <div className="student-table-wrap">
      {/* Header */}
      <div className="table-header-row">
        <span>#</span>
        <span>Student</span>
        <span>Attendance</span>
        <span className="col-status">Status</span>
        <span className="col-email">Email</span>
      </div>

      {/* Results meta */}
      <div className="results-meta">
        <span>Showing {students.length} student{students.length !== 1 ? 's' : ''}</span>
        {selectedStudent && (
          <span style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Selected: {selectedStudent.name}
          </span>
        )}
      </div>

      {/* Rows */}
      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <div className="empty-state-title">No students found</div>
          <div className="empty-state-desc">Try changing the filter or search term.</div>
        </div>
      ) : (
        students.map((student, i) => (
          <StudentRow
            key={student.id}
            student={student}
            index={i}
            isSelected={selectedStudent?.id === student.id}
            onClick={onSelect}
          />
        ))
      )}
    </div>
  );
}
