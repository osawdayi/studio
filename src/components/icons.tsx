import type { SVGProps } from 'react';

export function FootballIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2.2C17.5 2.2 22 6.7 22 12s-4.5 9.8-10 9.8S2 17.3 2 12 6.5 2.2 12 2.2z" />
      <path d="M12 2.2C6.5 2.2 2 6.7 2 12s4.5 9.8 10 9.8S22 17.3 22 12 17.5 2.2 12 2.2z" transform="rotate(90 12 12)" />
      <path d="M12 2.2V21.8" />
      <path d="M2.2 12H21.8" />
      <path d="M6 6L18 18" />
      <path d="M6 18L18 6" />
    </svg>
  );
}
