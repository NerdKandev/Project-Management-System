
import User from '../models/user.model';
import { AppError } from '../utils/AppError';
import { signToken } from '../utils/jwt';

export const registerService = async (data: any) => {
  //Kiểm tra Email có bị trùng lặp trong DB hay không?
  const existingUser = await User.findOne({ email: data.email });
  if (existingUser) {
    throw new AppError('Email này đã được sử dụng. Vui lòng chọn Email khác.', 400);
  }

  //Tạo User mới trong DB
  // Lưu ý: data ở đây đã quá "sạch sẽ" do Zod hứng filter rồi, an tâm gọi lệnh create.
  const newUser = await User.create({
    name: data.name,
    email: data.email,
    password: data.password,
    role: data.role || 'Member' // Mặc định role là Member
  });

  //Xoá trường mật khẩu để khỏi rò rỉ khi gởi kết quả về
  newUser.password = undefined as any;

  //Phát Token cho Frontend sử dụng để truy cập tài nguyên
  const token = signToken(newUser._id.toString(), newUser.role);

  return { user: newUser, token };
};

export const loginService = async (data: any) => {
  const user: any = await User.findOne({ email: data.email }).select('+password');

  if (!user) {
    throw new AppError('Email không tồn tại hoặc mật khẩu không chính xác.', 401); // 401 Unauthorized
  }

  const isCorrect = await user.correctPassword(data.password, user.password);

  if (!isCorrect) {
    throw new AppError('Email không tồn tại hoặc mật khẩu không chính xác.', 401);
  }

  // 4. Cấp JWT Token
  const token = signToken(user._id.toString(), user.role);

  // Ẩn mật khẩu khi trả data
  user.password = undefined;

  return { user, token };
};
