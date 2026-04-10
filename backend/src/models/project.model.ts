import mongoose, { Schema, Document, Types } from "mongoose";

export interface IProject extends Document {
    name: string;
    description?: string;
    owner: Types.ObjectId; //Id của người tạo (User)
    members: Types.ObjectId[]; //Danh sách Id của thành viên (User) tham gia dự án
    status: 'active' | 'completed' | 'archived';
    priority: 'low' | 'medium' | 'high';
    createdAt: Date;
    updatedAt: Date;
}

const projectSchema = new Schema<IProject>({
    name: {
        type: String,
        required: [true, 'Vui lòng cung cấp tên dự án'],
        trim: true,
        minlength: [3, 'Tên dự án cần tối thiểu 3 ký tự'],
        maxlength: [100, 'Tên dự án không quá 100 ký tự']
    },

    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Mô tả dự án không quá 500 ký tự'],
        default: ''
    }, 
    
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User', // Tham chiếu đến model User
        required: [true, 'Vui lòng cung cấp người sở hữu dự án']
    },

    members: [{
        type: Schema.Types.ObjectId,
        ref: 'User' // Tham chiếu đến model User
    }],

    status: {
        type: String,
        enum: {
            values: ['active', 'completed', 'archived'],
            message: 'Trạng thái {VALUE} dự án không hợp lệ, hệ thống chỉ chấp nhận active, completed hoặc archived'
        },
        default: 'active'
    },

    priority: {
        type: String,
        enum: {
            values: ['low', 'medium', 'high'],
            message: 'Mức độ ưu tiên {VALUE} dự án không hợp lệ, hệ thống chỉ chấp nhận low, medium hoặc high'
        }, 
        default: 'medium'
    }
}, {
    timestamps: true
});

const Project = mongoose.model<IProject>("Project", projectSchema);
export default Project;