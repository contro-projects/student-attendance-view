// Seeded pseudo-random so attendance values are stable across renders
function seededRandom(seed) {
  let s = seed;
  s = (s ^ 61) ^ (s >>> 16);
  s += s << 3;
  s ^= s >>> 4;
  s *= 0x27d4eb2d;
  s ^= s >>> 15;
  return (s >>> 0) / 4294967296;
}

export function addAttendance(users) {
  return users.map(user => {
    const raw = seededRandom(user.id * 7 + 13);
    // Spread: ~40% chance of being below 75 to make filtering interesting
    const attendance = Math.round(raw < 0.4 ? 50 + raw * 62 : 75 + raw * 24);
    return { ...user, attendance: Math.min(99, Math.max(40, attendance)) };
  });
}

export function getStatus(attendance) {
  return attendance >= 75 ? 'Present' : 'Absent';
}

export function getColorKey(attendance) {
  return attendance >= 75 ? 'green' : 'red';
}

export function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();
}

export function getAvatarClass(id) {
  return `av-${id % 10}`;
}
