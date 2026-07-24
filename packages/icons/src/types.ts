import type { SVGProps } from "react";

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Tamanho em px (largura e altura). @default 20 */
  size?: number;
}
