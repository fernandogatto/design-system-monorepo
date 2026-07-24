import type { IconProps } from "../types";

export function ChevronDownIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-hidden={props["aria-label"] ? undefined : true}
      {...props}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
