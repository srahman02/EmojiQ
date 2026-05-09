interface QIconProps {
  size?: number;
  className?: string;
  id?: string;
}

export default function QIcon({ size = 36, className = '', id = 'qg' }: QIconProps) {
  const gradId = `${id}-grad`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366f1" />
          <stop offset="1" stopColor="#9333ea" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="11" fill={`url(#${gradId})`} />
      {/* Q circle */}
      <circle cx="22" cy="21" r="10" stroke="white" strokeWidth="3.2" fill="none" />
      {/* Q tail */}
      <line x1="28" y1="27" x2="33" y2="33" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}
