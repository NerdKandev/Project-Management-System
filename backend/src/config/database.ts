import mongoose from 'mongoose';

/**
 * Hàm kết nối tới MongoDB
 */
export const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
      throw new Error('MONGODB_URI không được định nghĩa trong file .env');
    }

    // Kết nối tới MongoDB
    const conn = await mongoose.connect(mongoURI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`Cú pháp kết nối MongoDB Lỗi: ${error.message}`);
    process.exit(1);
  }
};
