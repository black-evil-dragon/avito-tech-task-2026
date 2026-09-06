export type PathParam = string | number;

export interface ErrorResponse {
    error: {
        code: string
        message: string
        details: Record<string, string>
    }
}