import { HTMLAttributes } from 'react';

export function Npm({ ...rest }: HTMLAttributes<SVGSVGElement>) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={800}
      height={800}
      fill='none'
      viewBox='0 0 24 24'
      strokeWidth={2}
      {...rest}
    >
      <path
        fill='currentColor'
        fillRule='evenodd'
        d='M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5Zm1-3V6h12v12h-3V9h-3v9H6Z'
        clipRule='evenodd'
      />
    </svg>
  );
}
