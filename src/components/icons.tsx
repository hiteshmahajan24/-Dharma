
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
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            <circle cx="12" cy="12" r="10" />
            {/* 16 sharp blades around the circumference */}
            <path d="M12 2 L13 4 L11 4 Z" />
            <path d="M22 12 L20 13 L20 11 Z" />
            <path d="M12 22 L11 20 L13 20 Z" />
            <path d="M2 12 L4 11 L4 13 Z" />

            <path d="M5.64 5.64 L7.05 7.05 L5.64 8.46 Z" />
            <path d="M18.36 5.64 L16.95 7.05 L18.36 8.46 Z" />
            <path d="M18.36 18.36 L16.95 16.95 L18.36 15.54 Z" />
            <path d="M5.64 18.36 L7.05 16.95 L5.64 15.54 Z" />
            
            <path d="M4 12 L4 11 L2 12 L4 13 L4 12" transform="rotate(22.5, 12, 12)" />
            <path d="M20 12 L20 13 L22 12 L20 11 L20 12" transform="rotate(22.5, 12, 12)" />

            <path d="M4 12 L4 11 L2 12 L4 13 L4 12" transform="rotate(-22.5, 12, 12)" />
            <path d="M20 12 L20 13 L22 12 L20 11 L20 12" transform="rotate(-22.5, 12, 12)" />

            <path d="M12 2 L13 4 L11 4 Z" transform="rotate(45, 12, 12)" />
            <path d="M12 22 L11 20 L13 20 Z" transform="rotate(45, 12, 12)" />
            <path d="M12 2 L13 4 L11 4 Z" transform="rotate(-45, 12, 12)" />
            <path d="M12 22 L11 20 L13 20 Z" transform="rotate(-45, 12, 12)" />
        </svg>
    )
}

export function FeatherIcon(props: SVGProps<SVGSVGElement>) {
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
            <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
            <path d="m16 16-4-4" />
            <path d="m21.5 21.5-1.41-1.41" />
        </svg>
    )
}
