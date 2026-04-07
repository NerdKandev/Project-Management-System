import { Request, Response, NextFunction } from 'express';
import { registerService, loginService } from '../services/user.service';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await registerService(req.body);
    res.status(201).json({
      status: 'success',
      token: data.token,
      data: {
        user: data.user
      }
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await loginService(req.body);

    res.status(200).json({
      status: 'success',
      token: data.token,
      data: {
        user: data.user
      }
    });
  } catch (error) {
    next(error);
  }
};
