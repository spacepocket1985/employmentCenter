import { TTrustboxCategory } from 'src/types/types';

// ============================================
// Справочники для формы Ящика доверия
// ============================================

/** Список категорий для выпадающего списка */
export const TRUSTBOX_CATEGORIES: {
  value: TTrustboxCategory;
  label: string;
}[] = [
  { value: 'corruption', label: 'Коррупция' },
  { value: 'hr', label: 'Кадры и условия труда' },
  { value: 'security', label: 'Охрана труда' },
  { value: 'finance', label: 'Финансы' },
  { value: 'ethics', label: 'Этика' },
  { value: 'other', label: 'Другое' },
];

/** Максимальный размер файла (МБ) */
export const TRUSTBOX_MAX_FILE_MB = 5;

/** Допустимые расширения файлов (для подсказки пользователю) */
export const TRUSTBOX_ALLOWED_EXTENSIONS =
  '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.bmp,.webp,.zip,.rar,.7z';
