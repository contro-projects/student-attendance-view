import { useState } from 'react';
import { MdSchool } from 'react-icons/md';
import { useStudents } from './hooks/useStudents';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';

export default function App() {
  const { students, loading, error } = useStudents();

  const [filterType,  setFilterType]  = useState('All');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showLow,     setShowLow]     = useState(false);
  const [sortActive,  setSortActive]  = useState(false);
  const [sortAsc,     setSortAsc]     = useState(false);
  const [search,      setSearch]      = useState('');

  // Compute filtered list
  let visible = students.filter(s => {
    const matchesFilter =
      filterType === 'All'     ? true :
      filterType === 'Present' ? s.attendance >= 75 :
      s.attendance < 75;

    const matchesLow    = showLow ? s.attendance < 75 : true;
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesLow && matchesSearch;
  });

  if (sortActive) {
    visible = [...visible].sort((a, b) =>
      sortAsc ? a.attendance - b.attendance : b.attendance - a.attendance
    );
  }

  const handleSelect = student => {
    setSelectedStudent(prev => prev?.id === student.id ? null : student);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <div className="header-icon"><MdSchool /></div>
            <div>
              <div className="app-title">Student Attendance Viewer</div>
              <div className="app-subtitle">Track and monitor student attendance records</div>
            </div>
          </div>
          <div className="header-meta">
            {!loading && !error && (
              <>
                <div>{students.length} students enrolled</div>
                <div>{students.filter(s => s.attendance < 75).length} need attention</div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="app-main">
        {loading && (
          <div className="center-state">
            <div className="spinner" />
            <div className="spinner-text">Loading student data...</div>
          </div>
        )}

        {error && (
          <div className="error-card">
            Failed to load students: {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <StatsBar students={students} />

            <FilterBar
              students={students}
              filterType={filterType}   setFilterType={setFilterType}
              showLow={showLow}         setShowLow={setShowLow}
              sortActive={sortActive}   setSortActive={setSortActive}
              sortAsc={sortAsc}         setSortAsc={setSortAsc}
              search={search}           setSearch={setSearch}
            />

            <div className={`content-layout${selectedStudent ? '' : ' no-detail'}`}>
              <StudentList
                students={visible}
                selectedStudent={selectedStudent}
                onSelect={handleSelect}
              />

              {selectedStudent && (
                <StudentDetail
                  student={selectedStudent}
                  onClose={() => setSelectedStudent(null)}
                />
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
