/**
 * Illustration vectorielle d'un ZERO vu de dos, coque transparente.
 * Sert d'image produit tant que les photos ne sont pas fournies,
 * et de base à l'animation signature (les 4 modules séparables).
 */
import type { ModuleId } from "@/content/products";
import { FLOWER_PATH, KATAKANA_PATH } from "./Logo";

export const PHONE_VIEWBOX = "0 0 240 480";

type LayerProps = { color: string; accent?: string };

/** Écran + châssis + carte mère : la couche du fond. */
export function ScreenLayer({ color, accent }: LayerProps) {
  return (
    <g>
      <rect x="6" y="6" width="228" height="468" rx="34" fill={color} />
      <rect x="14" y="14" width="212" height="452" rx="28" fill="#211D1A" />
      {/* carte mère */}
      <rect x="132" y="30" width="80" height="140" rx="6" fill="#332D28" />
      <rect x="142" y="42" width="30" height="30" rx="3" fill="#4A423B" />
      <rect x="178" y="42" width="24" height="14" rx="2" fill="#4A423B" />
      <rect x="178" y="62" width="24" height="10" rx="2" fill="#4A423B" />
      <rect x="142" y="80" width="60" height="6" rx="2" fill="#4A423B" />
      <rect x="142" y="94" width="40" height="6" rx="2" fill="#4A423B" />
      <path d="M150 112h50M150 122h40M150 132h46M150 142h30" stroke="#5C534A" strokeWidth="2" />
      {/* connecteurs et nappes */}
      <rect
        x="100"
        y="176"
        width="40"
        height="10"
        rx="2"
        fill={accent ?? "#8C6F55"}
        opacity="0.9"
      />
      <path d="M40 420h160" stroke="#3A332D" strokeWidth="6" strokeLinecap="round" />
      <rect x="96" y="440" width="48" height="12" rx="6" fill="#3A332D" />
      {/* vis du châssis */}
      {[
        [30, 30],
        [210, 30],
        [30, 450],
        [210, 450],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#6B6158" />
      ))}
    </g>
  );
}

export function BatteryLayer({ accent }: LayerProps) {
  return (
    <g>
      <rect x="38" y="196" width="164" height="214" rx="10" fill="#5A524A" />
      <rect
        x="38"
        y="196"
        width="164"
        height="214"
        rx="10"
        fill="none"
        stroke="#7A7067"
        strokeWidth="2"
      />
      <rect x="54" y="214" width="70" height="8" rx="3" fill="#E9E2D4" opacity="0.85" />
      <rect x="54" y="230" width="44" height="6" rx="3" fill="#E9E2D4" opacity="0.5" />
      <rect
        x="166"
        y="370"
        width="22"
        height="26"
        rx="3"
        fill={accent ?? "#EE6E00"}
        opacity="0.9"
      />
      <path d="M54 380h90" stroke="#E9E2D4" strokeOpacity="0.35" strokeWidth="2" />
    </g>
  );
}

export function CameraLayer({ accent }: LayerProps) {
  return (
    <g>
      <rect x="26" y="26" width="96" height="140" rx="20" fill="#1A1715" />
      <rect
        x="26"
        y="26"
        width="96"
        height="140"
        rx="20"
        fill="none"
        stroke={accent ?? "#6B6158"}
        strokeWidth="3"
      />
      {[62, 124].map((cy) => (
        <g key={cy}>
          <circle cx="74" cy={cy} r="24" fill="#2C2724" />
          <circle cx="74" cy={cy} r="15" fill="#0E0C0B" />
          <circle cx="68" cy={cy - 6} r="4" fill="#E9E2D4" opacity="0.35" />
        </g>
      ))}
      <circle cx="108" cy="92" r="5" fill="#F4EFE6" opacity="0.8" />
    </g>
  );
}

export function ShellLayer({ color }: LayerProps) {
  return (
    <g>
      <rect x="6" y="6" width="228" height="468" rx="34" fill={color} fillOpacity="0.16" />
      <rect
        x="7.5"
        y="7.5"
        width="225"
        height="465"
        rx="32.5"
        fill="none"
        stroke={color}
        strokeWidth="3"
      />
      {/* reflet discret de la coque transparente */}
      <path d="M40 18 L90 18 L28 140 L20 120 Z" fill="#FFFFFF" opacity="0.07" />
      {/* logo gravé sur la batterie, comme sur les photos */}
      <g transform="translate(97 270) scale(0.125)" fill="#F4EFE6" opacity="0.5">
        <path d={FLOWER_PATH} fillRule="evenodd" />
        <path d={KATAKANA_PATH} transform="translate(0.4 584.8) scale(1.97)" />
      </g>
      {[
        [30, 30],
        [210, 30],
        [30, 450],
        [210, 450],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle
            cx={x}
            cy={y}
            r="5"
            fill="none"
            stroke="#F4EFE6"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <path d={`M${x - 2.5} ${y}h5`} stroke="#F4EFE6" strokeOpacity="0.6" strokeWidth="1.5" />
        </g>
      ))}
    </g>
  );
}

export const LAYERS: Record<ModuleId, (p: LayerProps) => React.ReactElement> = {
  ecran: ScreenLayer,
  batterie: BatteryLayer,
  camera: CameraLayer,
  coque: ShellLayer,
};

type Props = {
  color: string;
  accent?: string;
  className?: string;
  /** Texte alternatif ; vide = décoratif. */
  label?: string;
};

export function PhoneArt({ color, accent, className, label }: Props) {
  return (
    <svg
      viewBox={PHONE_VIEWBOX}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <ScreenLayer color={color} accent={accent} />
      <BatteryLayer color={color} accent={accent} />
      <CameraLayer color={color} accent={accent} />
      <ShellLayer color={color} accent={accent} />
    </svg>
  );
}
