import axios from 'axios';

export async function fetchStudents() {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/users');
  return data;
}
