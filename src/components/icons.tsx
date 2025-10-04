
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
            viewBox="0 0 200 200"
            {...props}
        >
            <defs>
                <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#FFDF00', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#B8860B', stopOpacity: 1}} />
                </linearGradient>
            </defs>
            
            <g transform="translate(100, 100)">
                {/* Outer Ring */}
                <circle cx="0" cy="0" r="90" fill="url(#gold-gradient)" stroke="#DAA520" strokeWidth="2"/>
                
                {/* Blades */}
                {[...Array(32)].map((_, i) => {
                    const angle = (i / 32) * 360;
                    return (
                        <path
                            key={i}
                            d="M 80 0 L 100 0 L 95 10 L 80 5 Z"
                            fill="url(#gold-gradient)"
                            stroke="#B8860B"
                            strokeWidth="0.5"
                            transform={`rotate(${angle})`}
                        />
                    );
                })}

                {/* Inner Ring */}
                <circle cx="0" cy="0" r="70" fill="url(#gold-gradient)" stroke="#B8860B" strokeWidth="2"/>

                {/* Spokes */}
                {[...Array(8)].map((_, i) => {
                    const angle = (i / 8) * 360;
                    return (
                        <line
                            key={i}
                            x1="20" y1="0"
                            x2="70" y2="0"
                            stroke="#DAA520"
                            strokeWidth="3"
                            transform={`rotate(${angle})`}
                        />
                    );
                })}
                {/* Center Hole - this should be rendered last to appear on top */}
                <circle cx="0" cy="0" r="20" fill="hsl(var(--background))" />
            </g>
        </svg>
    )
}
