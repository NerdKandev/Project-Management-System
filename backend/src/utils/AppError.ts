/**
 * AppError class mở rộng Error mặc định của NodeJS.
 * Nó giúp đính kèm thêm statusCode (để biết lỗi là 400 hay 404, 500)
 * và isOperational (biết là lỗi có dự tính trước - không phải sập app).
 */
export class AppError extends Error {
  public statusCode: number;
  public status: string;
  public isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // Các lỗi từ AppError đều là lỗi chúng ta dự đoán được (Operational)

    // Bỏ qua class này trong stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}
