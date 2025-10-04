
import type { SVGProps } from 'react';

export function TempleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 13.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7.5" />
      <path d="M12 2v2" />
      <path d="m18.5 13.5-5.2-3.8c-.6-.4-1.5-.4-2.1 0L6 13.5" />
      <path d="M2 13.5h20" />
      <path d="M4 22v-6" />
      <path d="M20 22v-6" />
      <path d="M12 22v-6" />
      <path d="M6 16h12" />
    </svg>
  );
}

export function SudarshanChakraIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 200 100"
            {...props}
        >
            <defs>
                <linearGradient id="gold-gradient-horizontal" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FDE047" />
                    <stop offset="50%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
                 <linearGradient id="gold-gradient-vertical" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FEF3C7" />
                    <stop offset="50%" stopColor="#FDE68A" />
                    <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
            </defs>

            <g transform="translate(100, 50)">
                {/* Blades */}
                {[...Array(72)].map((_, i) => {
                    const angle = (i / 72) * 360;
                    return (
                        <path
                            key={i}
                            d="M 90 0 L 100 0 L 95 3 Z"
                            fill="url(#gold-gradient-horizontal)"
                            stroke="#ca8a04"
                            strokeWidth="0.2"
                            transform={`rotate(${angle}) scale(1, 0.5)`}
                        />
                    );
                })}

                {/* Main Body */}
                <ellipse cx="0" cy="0" rx="90" ry="45" fill="url(#gold-gradient-vertical)" />

                {/* Spokes */}
                {[...Array(4)].map((_, i) => {
                    const angle = (i / 4) * 360;
                    return (
                        <path
                            key={i}
                            d="M 20 0 L 90 0"
                            stroke="rgba(255,255,255,0.4)"
                            strokeWidth="2"
                            transform={`rotate(${angle}) scale(1, 0.5)`}
                        />
                    );
                })}

                {/* Center Hole */}
                <ellipse cx="0" cy="0" rx="18" ry="9" fill="hsl(var(--background))" />
            </g>
        </svg>
    )
}
