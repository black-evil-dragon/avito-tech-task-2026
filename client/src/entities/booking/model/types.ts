import type { Office } from "@entities/office";
import type { RoomSummary } from "@entities/room";

export interface Booking {
    id: string;
    roomId: string;
    userId: string;
    title: string;
    comment: string | null;
    startsAt: string;
    endsAt: string;
    createdAt: string;
    room: RoomSummary;
    office: Office;
    // owner: User;
}


export type Scope = "all" | "upcoming" | "past"