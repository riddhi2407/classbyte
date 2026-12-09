import { useState } from 'react';
// Shows the image; if the file is missing it shows a clean placeholder tile (never a broken image).
export default function ImageWithFallback({ src, alt, icon = 'bi-image', ratio = 'ratio-16x9', className = 'rounded-4 overflow-hidden' }) {
  const [bad, setBad] = useState(false);
  return (
    <div className={`ratio ${ratio} ${className}`}>
      {bad ? (
        <div className="bg-primary-subtle text-primary d-flex flex-column align-items-center justify-content-center text-center p-2">
          <i className={`bi ${icon} fs-1`} /><small className="fw-semibold">{alt}</small>
        </div>
      ) : <img src={src} alt={alt} onError={() => setBad(true)} className="object-fit-cover w-100 h-100" loading="lazy" />}
    </div>
  );
}
