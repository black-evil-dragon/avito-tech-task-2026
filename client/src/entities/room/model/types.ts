import type { Office } from "@entities/office";

export interface Room {
    id: string;
    officeId: string;
    name: string;
    floor: number;
    capacity: number;
    // features: Feature[];
    office: Office;
    available?: boolean;
}