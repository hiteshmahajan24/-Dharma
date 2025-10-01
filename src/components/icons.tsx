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
