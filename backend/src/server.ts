import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database';
import { AppError } from './utils/AppError';
import { globalErrorHandler } from './middlewares/error.middleware';
import userRouter from './routes/user.route';
import projectRouter from './routes/project.route';

// Load biến môi trường từ .env
dotenv.config();

const app = express();

// Cho phép frontend gọi API cross-origin
app.use(cors());

// Cấu hình Express đọc JSON
app.use(express.json());

//KẾT NỐI DATABASE
connectDB();

// ROUTES
app.use('/api/v1/auth', userRouter);
app.use('/api/v1/projects', projectRouter);

// Xử lý các Route không tồn tại (404 Not Found)
app.all('*', (req: Request, res: Response, next: NextFunction) => {
  // Bất kỳ đối số nào đẩy vào hàm next(), Express cũng sẽ ghi nhận đó là Error 
  // và nhảy thẳng tới Global Error Handler
  next(new AppError(`Không thể tìm thấy URL ${req.originalUrl} trên máy chủ.`, 404));
});

// GLOBAL ERROR HANDLER
app.use(globalErrorHandler);

//START SERVER
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server đang chạy trên cổng ${PORT} (${process.env.NODE_ENV})`);
});
