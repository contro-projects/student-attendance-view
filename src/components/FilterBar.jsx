import { FiSearch, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import { MdPeople, MdCheckCircle, MdCancel } from 'react-icons/md';

const TABS = [
  { value: 'All',     label: 'All',     icon: <MdPeople />,       cls: '' },
  { value: 'Present', label: 'Present', icon: <MdCheckCircle />,  cls: 'green-tab' },
  { value: 'Absent',  label: 'Absent',  icon: <MdCancel />,       cls: 'red-tab' },
];

export default function FilterBar({
  students,
  filterType, setFilterType,
  showLow, setShowLow,
  sortAsc, setSortAsc,
  sortActive, setSortActive,
  search, setSearch,
}) {
  const count = tab =>
    tab === 'All'     ? students.length :
    tab === 'Present' ? students.filter(s => s.attendance >= 75).length :
    students.filter(s => s.attendance < 75).length;

  const handleSortClick = () => {
    if (!sortActive) { setSortActive(true); setSortAsc(false); }
    else if (!sortAsc) { setSortAsc(true); }
    else { setSortActive(false); setSortAsc(false); }
  };

  return (
    <div className="controls">
      {/* Search */}
      <div className="search-wrap">
        <FiSearch className="search-icon-el" />
        <input
          type="text"
          className="search-input"
          placeholder="Search student name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="ctrl-divider" />

      {/* Filter tabs */}
      <div className="filter-tabs">
        {TABS.map(tab => (
          <button
            key={tab.value}
            className={`filter-tab ${tab.cls}${filterType === tab.value ? ' active' : ''}`}
            onClick={() => setFilterType(tab.value)}
          >
            {tab.icon}
            {tab.label}
            <span className="tab-pill">{count(tab.value)}</span>
          </button>
        ))}
      </div>

      <div className="ctrl-divider" />

      {/* Low attendance toggle */}
      <label className="toggle-wrap" title="Show only students below 75%">
        <div className={`toggle-track${showLow ? ' on' : ''}`}>
          <div className="toggle-thumb" />
        </div>
        <input type="checkbox" checked={showLow} onChange={e => setShowLow(e.target.checked)} />
        Show below 75% only
      </label>

      <div className="ctrl-divider" />

      {/* Sort */}
      <button
        className={`sort-btn${sortActive ? ' active' : ''}`}
        onClick={handleSortClick}
        title="Sort by attendance percentage"
      >
        {sortActive && sortAsc ? <FiArrowUp size={13} /> : <FiArrowDown size={13} />}
        Sort by %
      </button>
    </div>
  );
}
