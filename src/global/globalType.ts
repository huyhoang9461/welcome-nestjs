export type ResponseType<T> = {
    data?: T | T[];
    statusCode?: number;
    message?: string;
}

export type MetaParams = {
    search: string,
    page: string,
}