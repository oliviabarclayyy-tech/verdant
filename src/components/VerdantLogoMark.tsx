import { useId } from 'react';

interface VerdantLogoMarkProps {
  className?: string;
}

/**
 * Twin-leaf botanical emblem in warm metallic gold matching the Verdant Studio identity.
 */
export function VerdantLogoMark({ className = 'w-8 h-8' }: VerdantLogoMarkProps) {
  const uid = useId();
  const lightGradId = `${uid}-light`;
  const shadeGradId = `${uid}-shade`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={lightGradId}
          x1="18"
          y1="4"
          x2="34"
          y2="35"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F9DF8B" />
          <stop offset="52%" stopColor="#E4B852" />
          <stop offset="100%" stopColor="#B88B32" />
        </linearGradient>
        <linearGradient
          id={shadeGradId}
          x1="4"
          y1="14"
          x2="20"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F1CE6D" />
          <stop offset="100%" stopColor="#B98A2E" />
        </linearGradient>
      </defs>

      {/* Left smaller angled leaf */}
      <path
        d="M19.2 35.2C10.8 32.8 5.2 26.2 4.5 14.2C13.6 15.8 18.6 22.1 19.2 35.2Z"
        fill={`url(#${shadeGradId})`}
      />
      <path
        d="M6.8 16.5C11.6 21.8 15.6 27.6 19 34.8"
        stroke="#04190D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />

      {/* Right taller sculptural leaf */}
      <path
        d="M20.2 35.4C18.8 20.6 23.6 10.6 35.2 4.6C36.4 17.8 31.4 29.8 20.2 35.4Z"
        fill={`url(#${lightGradId})`}
      />
      <path
        d="M32.6 7.4C26.9 15.8 22.7 24.4 20.4 34.8"
        stroke="#04190D"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />

      {/* Secondary lower right petal fold for crisp botanical depth */}
      <path
        d="M20.5 35.2C23.8 27.2 28.4 22.6 35.4 19.8C33.8 27.4 28.8 32.8 20.5 35.2Z"
        fill="#F6D87E"
        fillOpacity="0.45"
      />
    </svg>
  );
}
