export interface IApiError {
  detail: string;
  errors?: unknown;
  statusCode?: number;
}
