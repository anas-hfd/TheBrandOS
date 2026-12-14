import {
  Archive,
  Boxes,
  Film,
  FolderOpen,
  Monitor,
  Music2,
  Package,
  PenTool,
  type LucideIcon,
} from "lucide-react";

import type { StudioId } from "@/content/studios";

export const studioIcons: Record<StudioId, LucideIcon> = {
  universe: Boxes,
  canvas: PenTool,
  motion: Film,
  sound: Music2,
  packaging: Package,
  web: Monitor,
  iconography: FolderOpen,
  export: Archive,
};
