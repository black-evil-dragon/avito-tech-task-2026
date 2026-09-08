import { PenToolIcon, TvIcon, UserIcon, VideoIcon } from "@hugeicons/core-free-icons";

export const featuresIcons: Record<string, IconSvgObject> = {
    capacity: UserIcon,
    display: TvIcon,
    whiteboard: PenToolIcon,
    video: VideoIcon,
} as const