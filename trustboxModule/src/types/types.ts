// Базовый тип ответа от API
type BaseApiResponse = {
  success: boolean;
  message: string;
  errors?: string[];
};

// Типизированный ответ от API
export interface ApiResponse<T = unknown> extends BaseApiResponse {
  data?: T;
}

// Типы для опций запроса
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

/** Категории обращений */
export type TTrustboxCategory =
  | 'hr'
  | 'security'
  | 'finance'
  | 'ethics'
  | 'corruption'
  | 'other';

/** DTO, которое отправляется на бэкенд (формируется в FormData) */
export type TTrustboxFormData = {
  category: TTrustboxCategory;
  subject: string;
  message: string;
  contactEmail: string;
  consent: boolean;
};

/** Успешный ответ от бэкенда */
export type TTrustboxSuccessResponse = {
  ok: true;
  id: string;
};

/** Ответ с ошибкой от бэкенда */
export type TTrustboxErrorResponse = {
  ok: false;
  error: string;
};
