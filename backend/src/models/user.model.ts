import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Vui lòng cung cấp tên của bạn'],
    minlength: [2, 'Tên cần tối thiểu 2 ký tự'],
    maxlength: [50, 'Tên không quá 50 ký tự']
  },
  email: {
    type: String,
    required: [true, 'Vui lòng cung cấp email'],
    unique: true,
    lowercase: true,
    match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Email không đúng định dạng hợp lệ']
  },
  password: {
    type: String,
    required: [true, 'Vui lòng cung cấp mật khẩu'],
    minlength: [6, 'Mật khẩu cần tối thiểu 6 ký tự'],
    select: false //Không lấy trường này khi query `User.find()`
  },
  role: {
    type: String,
    enum: {
      values: ['Admin', 'Member'],
      message: 'Quyền (Role) không hợp lệ, hệ thống chỉ chấp nhận Admin hoặc Member'
    },
    default: 'Member'
  }
}, {
  timestamps: true
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.correctPassword = async function (candidatePassword: string, userPasswordHash: string) {
  return await bcrypt.compare(candidatePassword, userPasswordHash);
};

const User = mongoose.model('User', userSchema);
export default User;
