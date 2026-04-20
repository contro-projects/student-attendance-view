import { useState, useEffect } from 'react';
import { fetchStudents } from '../services/api';
import { addAttendance } from '../utils/helpers';

export function useStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  useEffect(() => {
    fetchStudents()
      .then(data => {
        setStudents(addAttendance(data));
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Failed to fetch students');
        setLoading(false);
      });
  }, []);

  return { students, loading, error };
}
