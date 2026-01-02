import { ApiError } from "../errors/ApiError";

export const isApiError = (err: unknown): err is ApiError =>
    err instanceof ApiError;