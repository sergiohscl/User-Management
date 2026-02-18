export type ApiErrorResponse =
  | { detail: string }
  | { message: string }
  | { error: string }
  | { errors: string | Record<string, string[]> };
