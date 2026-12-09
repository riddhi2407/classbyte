import { useState } from 'react';
// Profile photo, or initials when there is no photo.
export default function Avatar({ name, photo, size = 40 }) {
  const [bad, setBad] = useState(false);
  if (photo && !bad) return <img src={photo} alt={name} width={size} height={size} className="rounded-circle object-fit-cover" onError={() => setBad(true)} />;
  const ini = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <svg className="text-primary flex-shrink-0" width={size} height={size} viewBox="0 0 40 40" role="img" aria-label={name}>
      <circle cx="20" cy="20" r="20" fill="currentColor" fillOpacity=".15" />
      <text x="20" y="25.5" textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor">{ini}</text>
    </svg>
  );
}
