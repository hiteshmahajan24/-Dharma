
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
            <path d="M12 4L14 7L12 6L10 7L12 4Z" />
            <path d="M20 12L17 14L18 12L17 10L20 12Z" />
            <path d="M12 20L10 17L12 18L14 17L12 20Z" />
            <path d="M4 12L7 10L6 12L7 14L4 12Z" />
            <path d="M6.34 6.34L8.46 8.46L7.76 9.17L5.64 7.05L6.34 6.34Z" />
            <path d="M17.66 6.34L15.54 8.46L16.24 9.17L18.36 7.05L17.66 6.34Z" />
            <path d="M17.66 17.66L15.54 15.54L16.24 14.83L18.36 16.95L17.66 17.66Z" />
            <path d="M6.34 17.66L8.46 15.54L7.76 14.83L5.64 16.95L6.34 17.66Z" />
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
