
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
            <circle cx="12" cy="12" r="3" fill="currentColor" />
            <path d="M12 2.1a9.9 9.9 0 0 1 9.9 9.9 9.9 9.9 0 0 1-9.9 9.9 9.9 9.9 0 0 1-9.9-9.9A9.9 9.9 0 0 1 12 2.1" />
            <path d="M12 2L12.7 4.5 12 4.5 11.3 4.5 12 2z" />
            <path d="M22 12L19.5 12.7 19.5 12 19.5 11.3 22 12z" />
            <path d="M12 22L11.3 19.5 12 19.5 12.7 19.5 12 22z" />
            <path d="M2 12L4.5 11.3 4.5 12 4.5 12.7 2 12z" />

            <path d="M5.64 5.64L7.5 7.5 6.7 8.2 4.9 6.36 5.64 5.64z" transform="rotate(8 12 12)" />
            <path d="M18.36 5.64L16.5 7.5 17.3 8.2 19.1 6.36 18.36 5.64z" transform="rotate(-8 12 12)" />
            <path d="M18.36 18.36L16.5 16.5 17.3 15.8 19.1 17.64 18.36 18.36z" transform="rotate(8 12 12)" />
            <path d="M5.64 18.36L7.5 16.5 6.7 15.8 4.9 17.64 5.64 18.36z" transform="rotate(-8 12 12)" />

            <path d="M4.2 9.5L6.5 10.2 6.5 10.9 4.2 11.6 4.2 9.5z" transform="rotate(-15 12 12)" />
            <path d="M19.8 9.5L17.5 10.2 17.5 10.9 19.8 11.6 19.8 9.5z" transform="rotate(15 12 12)" />
            <path d="M4.2 14.5L6.5 13.8 6.5 13.1 4.2 12.4 4.2 14.5z" transform="rotate(15 12 12)" />
            <path d="M19.8 14.5L17.5 13.8 17.5 13.1 19.8 12.4 19.8 14.5z" transform="rotate(-15 12 12)" />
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
