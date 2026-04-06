import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';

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
  // Operational, trusted error: Gửi message cho client
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }
  // Lập trình lỗi hoặc lỗi hệ thống không xác định: Không lộ stack trace bảo mật
  else {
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
 * Mọi "throw new Error" hoặc "next(error)" trong suốt App sẽ tập trung vào đây.
 */
export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Đảm bảo phải có statusCode, không có thì lỗi nội bộ server (500)
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, res);
  } else {
    sendErrorProd(err, res);
  }
};
