export interface RoomQueryParams {
    officeId: string,
    minCapacity: string,
    from: string,
    to: string
}


export interface RoomBookingsQueryParams {
    roomId: string
    from: string,
    to: string
}