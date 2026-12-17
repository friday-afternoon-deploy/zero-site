import { BatteryMedium, Camera, Smartphone, Square } from "lucide-react";
import type { ModuleId } from "@/content/products";

export const MODULE_ICONS = {
  batterie: BatteryMedium,
  ecran: Smartphone,
  camera: Camera,
  coque: Square,
} as const;

export function ModuleIcon({
  id,
  size = 28,
  className,
}: {
  id: ModuleId;
  size?: number;
  className?: string;
}) {
  const Icon = MODULE_ICONS[id];
  return <Icon size={size} strokeWidth={1.5} className={className} aria-hidden />;
}
