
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
            viewBox="0 0 100 40" 
            {...props}
        >
            <defs>
                <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#FFDF00', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#B8860B', stopOpacity: 1}} />
                </linearGradient>
            </defs>
            
            {/* Outer Ring */}
            <ellipse cx="50" cy="20" rx="48" ry="12" fill="url(#gold-gradient)" stroke="#DAA520" strokeWidth="0.5"/>
            
            {/* Inner Ring */}
            <ellipse cx="50" cy="20" rx="35" ry="9" fill="url(#gold-gradient)" stroke="#B8860B" strokeWidth="0.5"/>

            {/* Center Hole */}
            <ellipse cx="50" cy="20" rx="25" ry="6" fill="#F5F5DC" />

            {/* Blades */}
            {[...Array(24)].map((_, i) => {
                const angle = (i / 24) * 2 * Math.PI;
                const isTop = Math.sin(angle) > 0;
                
                const startX = 50 + 38 * Math.cos(angle);
                const startY = 20 + 9.5 * Math.sin(angle);
                
                const endX = 50 + 50 * Math.cos(angle);
                const endY = 20 + 13 * Math.sin(angle);
                
                const ctrlX = 50 + 45 * Math.cos(angle + (Math.PI / 12));
                const ctrlY = 20 + 11 * Math.sin(angle + (Math.PI / 12));

                return (
                    <path
                        key={i}
                        d={`M${startX},${startY} Q${ctrlX},${ctrlY} ${endX},${endY}`}
                        fill="url(#gold-gradient)"
                        stroke="#B8860B"
                        strokeWidth="0.3"
                        style={{ zIndex: isTop ? 1 : -1 }}
                    />
                );
            })}
        </svg>
    )
}
