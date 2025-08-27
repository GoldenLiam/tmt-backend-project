import { NotFoundException } from '@nestjs/common';

/**
 * Đảm bảo dữ liệu tồn tại, nếu null/undefined/array rỗng thì ném ra NotFoundException
 * @param data - dữ liệu lấy từ Prisma
 * @param message - thông báo lỗi custom
 */
export function ensureFound<T>(
  data: T | null | undefined,
  message = 'Không tìm thấy dữ liệu',
): T {
  if (
    data === null ||
    data === undefined ||
    (Array.isArray(data) && data.length === 0)
  ) {
    throw new NotFoundException(message);
  }
  return data;
}
