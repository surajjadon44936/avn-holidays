import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const defaults = { size: 24, strokeWidth: 1.75, fill: "none", stroke: "currentColor" };

export function IconSun({ size = 24, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...defaults} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
    </svg>
  );
}

export function IconPalm({ size = 24, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...defaults} {...props}>
      <path d="M12 22V10" strokeLinecap="round" />
      <path d="M12 10C12 6 8 3 4 4c2 3 4 5 8 6M12 10c0-4 4-7 8-6-2 3-4 5-8 6M12 10c-3-2-5-5-5-8 3 1 5 3 5 8M12 10c3-2 5-5 5-8-3 1-5 3-5 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconMountain({ size = 24, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...defaults} {...props}>
      <path d="M4 20L10 8l4 6 2-3 4 9H4z" strokeLinejoin="round" />
      <path d="M14 6l2-2 2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconCar({ size = 24, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...defaults} {...props}>
      <path d="M5 17h14v-5l-2-5H7L5 12v5z" strokeLinejoin="round" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function IconBed({ size = 24, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...defaults} {...props}>
      <path d="M3 14V8a2 2 0 012-2h8v8H5a2 2 0 00-2 2v2h16v-2a2 2 0 00-2-2h-2V6h4a2 2 0 012 2v8" strokeLinejoin="round" />
      <path d="M3 18h18" strokeLinecap="round" />
    </svg>
  );
}

export function IconMapPin({ size = 24, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...defaults} {...props}>
      <path d="M12 21s7-5.2 7-11a7 7 0 10-14 0c0 5.8 7 11 7 11z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function IconPhone({ size = 24, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...defaults} {...props}>
      <path d="M6.5 4.5A2 2 0 018 4h2.1a1 1 0 01.96.73l.7 2.8a1 1 0 01-.24 1l-1.2 1.2a12 12 0 005.2 5.2l1.2-1.2a1 1 0 011-.24l2.8.7a1 1 0 01.73.96V18a2 2 0 01-2 2h-.5C9.2 20 4 14.8 4 8.5V8a2 2 0 011.5-3.5z" strokeLinejoin="round" />
    </svg>
  );
}

export function IconWhatsApp({ size = 24, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="currentColor" stroke="none" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.89-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
