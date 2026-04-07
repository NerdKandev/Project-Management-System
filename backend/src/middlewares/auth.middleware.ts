import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError';
import User from '../models/user.model';


declare module 'express-serve-static-core' {
  interface Request {
    user?: any;
  }
}

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  try {
    //Vào header lấy chuỗi Token theo Format: "Bearer <token>"
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('Bạn chưa đăng nhập. Vui lòng đăng nhập để thực hiện.', 401));
    }
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);

    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return next(new AppError('Tài khoản sở hữu Token này không còn hoạt động, hoặc đã bị xóa đi.', 401));
    }

    req.user = currentUser;
    next();
  } catch (error) {
    next(new AppError('Phiên đăng nhập hỏng, có thể Token hết hạn. Vui lòng đăng nhập lại.', 401));
  }
};

export const restrictTo = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError('Role của bạn không có đủ quyền chạm vào luồng dữ liệu này.', 403)); // 403 Forbidden
    }
    next();
  };
};
