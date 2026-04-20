# Student Attendance Viewer

A React application for teachers to visually track student attendance and identify students with low attendance rates. Data is fetched from a public API and enriched with seeded attendance values to simulate a real classroom dataset.

## Features

**Live Data Fetching**
Student records are fetched from the JSONPlaceholder API using useEffect and Axios. Random but stable attendance percentages are assigned to each student using a seeded algorithm so values remain consistent across renders.

**Attendance Display**
Each student row shows their name, username, a color-coded progress bar, percentage label, and a status badge. Green indicates attendance at or above 75%. Red indicates below 75%.

**Filter Tabs**
Three filter buttons allow switching between All, Present (75% and above), and Absent (below 75%) views. Each tab shows a live count.

**Low Attendance Toggle**
A toggle switch labeled "Show below 75% only" cross-filters the current tab to isolate at-risk students.

**Sort by Attendance**
A sort button cycles through three states: unsorted, descending (highest first), and ascending (lowest first).

**Search**
A search input filters students by name in real time.

**Row Selection and Detail Panel**
Clicking any row highlights it and opens a detail panel on the right showing the student's full contact information, city, company, website, and a large attendance display with a progress bar. Clicking the same row again closes the panel.

**Stats Summary**
Four cards at the top show total students, count with good attendance, count with low attendance, and the class average percentage.

**State Management**
All UI state is managed with useState. Data fetching lives in a custom useStudents hook. No external state library is used.

## Tech Stack

| Category | Library |
| --- | --- |
| Framework | React 19 with Vite |
| HTTP | Axios |
| Icons | React Icons |

## Project Structure

```
src
  App.jsx                 Main component and state orchestration
  main.jsx                Entry point
  index.css               Design system and all styles
  components
    StatsBar.jsx           Four summary stat cards
    FilterBar.jsx          Search, filter tabs, toggle, and sort
    StudentList.jsx        Table of student rows
    StudentDetail.jsx      Selected student detail panel
  hooks
    useStudents.js         Fetches students and adds attendance data
  services
    api.js                 Axios call to JSONPlaceholder users endpoint
  utils
    helpers.js             Attendance generation, status, color, and avatar helpers
```

## Getting Started

Prerequisites: Node.js 18 or later and npm.

Install dependencies:

```
npm install
```

Start the development server:

```
npm run dev
```

Open `http://localhost:5173` in your browser.

Build for production:

```
npm run build
```

## API

Student data is fetched from:

```
https://jsonplaceholder.typicode.com/users
```

Attendance percentages between 40 and 99 are generated using a seeded pseudo-random function keyed to each student's ID, ensuring the same student always shows the same attendance across sessions.

## Color Coding Rules

| Attendance | Color | Status |
| --- | --- | --- |
| 75% and above | Green | Present |
| Below 75% | Red | Absent |

## Learning Outcomes

Complex filtering with multiple concurrent filter states, conditional styling based on data values, list item selection with detail view, loading and error states, custom data fetching hook with useEffect.
