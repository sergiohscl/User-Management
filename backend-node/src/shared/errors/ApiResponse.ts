export interface IApiResponse<T = unknown> {
  detail?: string;
  message?: string;
  data?: T;  
}
