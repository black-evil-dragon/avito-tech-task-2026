import type { Office } from "@entities/office";

export interface Room {
    id: string;
    officeId: string;
    name: string;
    floor: number;
    capacity: number;
    features: Feature[];
    office: Office;
    available?: boolean;
}


export interface RoomSummary {
    id: string;
    officeId: string;
    name: string;
    floor: number;
    capacity: number;
    available?: boolean;
    features: Feature[];
}


export interface Feature {
    code: string;
    name: string;
}