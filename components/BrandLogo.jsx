import { FIRM } from "../lib/branding";

export default function BrandLogo({ variant = "full", className = "", decorative = false }) {
  const icon = variant === "icon";
  return (
    <img src={icon ? FIRM.icon : FIRM.logo}
      alt={decorative ? "" : FIRM.name}
      width={icon ? 480 : 1280} height={icon ? 480 : 680}
      className={`block h-auto max-w-full object-contain ${className}`}
      decoding="async" />
  );
}
