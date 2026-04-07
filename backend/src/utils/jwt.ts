import jwt from 'jsonwebtoken';


export const signToken = (id: string, role: string): string => {
    const secret = process.env.JWT_SECRET;
    const expiresIn = process.env.JWT_EXPIRES_IN;

    if (!secret || !expiresIn) {
        throw new Error('Thiếu cấu hình JWT trong file .env');
    }

    return jwt.sign({ id, role }, secret, {
        expiresIn: expiresIn as any
    });
};