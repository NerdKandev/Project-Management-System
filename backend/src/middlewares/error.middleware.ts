import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';

/**
 * Xử lý lỗi Validation (Từ Mongoose Model ném ra)
 */
const handleValidationErrorDB = (err: any) => {
  // Hàm này lôi từng cái lỗi "Tên quá ngắn", "Mật khẩu thiếu" rồi nối bằng dấu phẩy
  const errors = Object.values(err.errors).map((el: any) => el.message);
  const message = `Dữ liệu bạn nhập không hợp lệ. ${errors.join(', ')}`;
  return new AppError(message, 400); // 400 Bad Request
};

/**
 * Xử lý lỗi trùng lặp (Từ MongoDB ném ra - Duplicate Key Error 11000)
 */
const handleDuplicateFieldsDB = (err: any) => {
  // Bóc tách tên bằng Regex (Rút trích giá trị gây trùng email)
  const value = err.errmsg ? err.errmsg.match(/(["'])(\\?.)*?\1/)[0] : '';
  const message = `Dữ liệu này đã tồn tại trong hệ thống: ${value}. Vui lòng nhập giá trị khác.`;
  return new AppError(message, 400);
};

/**
 * Hàm gửi lỗi chi tiết khi ở môi trường Development
 */
const sendErrorDev = (err: any, res: Response) => {
  res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack, // Trả stack trace để Debug nhanh hơn
  });
};

/**
 * Hàm gửi lỗi chung chung (giấu code) ở môi trường Production
 */
const sendErrorProd = (err: any, res: Response) => {
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  } else {
    // 1) Log lỗi (cần thiết cho developer backend)
    console.error('ERROR', err);

    // 2) Trả về lỗi chung chung
    res.status(500).json({
      status: 'error',
      message: 'Có sự cố xảy ra hệ thống',
    });
  }
};

/**
 * Global Error Handling Middleware
 */
export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, res);
  } else {
    // Tạo 1 bản copy của lỗi để Modify cho Production Mượt mà
    let error = { ...err };
    error.message = err.message;
    error.name = err.name; // MongoDB đôi khi giấu cái tên lỗi trong enumerable
    
    // Nếu là lỗi cấu trúc định dạng do Mongoose Model bật còi
    if (error.name === 'ValidationError') error = handleValidationErrorDB(error);
    
    // Nếu là lỗi trùng Email (Mã lỗi MongoDB 11000)
    if (error.code === 11000) error = handleDuplicateFieldsDB(error);
    
    sendErrorProd(error, res);
  }
};
