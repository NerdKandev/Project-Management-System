import { Request, Response, NextFunction } from 'express';
import * as ProjectService from '../services/project.service';
import { AppError } from '../utils/AppError';

const checkIsOwner = (project: any, userId: string) => project.owner._id.toString() === userId.toString();
const checkIsMember = (project: any, userId: string) => project.members.some((member: any) => member._id.toString() === userId.toString());

export const createProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user._id;
    const project = await ProjectService.createProject(req.body, ownerId);

    res.status(201).json({
      status: 'success',
      data: { project }
    });
  } catch (error) {
    next(error);
  }
};

export const getAllProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user._id;
    const projects = await ProjectService.getProjectByUser(userId);

    res.status(200).json({
      status: 'success',
      results: projects.length,
      data: { projects }
    });
  } catch (error) {
    next(error);
  }
};

export const getProjectById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const project = await ProjectService.getProjectById(id);

    if (!project) {
      return next(new AppError('Không tìm thấy dự án với ID này', 404));
    }

    // Kiểm tra quyền: Phải là owner hoặc member
    const userId = req.user._id.toString();

    if (!checkIsOwner(project, userId) && !checkIsMember(project, userId)) {
      return next(new AppError('Bạn không có quyền truy cập dự án này', 403));
    }

    res.status(200).json({
      status: 'success',
      data: { project }
    });
  } catch (error) {
    next(error);
  }
};

export const getProjectByUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user._id;
    const projects = await ProjectService.getProjectByUser(userId);

    res.status(200).json({
      status: 'success',
      results: projects.length,
      data: { projects }
    });

  } catch (error) {
    next(error);
  }
}

export const updateProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const project = await ProjectService.getProjectById(id);

    if (!project) {
      return next(new AppError('Không tìm thấy dự án để cập nhật', 404));
    }

    // Kiểm tra quyền: Chỉ owner mới được update
    if (!checkIsOwner(project, req.user._id)) {
      return next(new AppError('Chỉ người tạo dự án mới có quyền cập nhật thông tin', 403));
    }

    const updatedProject = await ProjectService.updateProject(id, req.body);

    res.status(200).json({
      status: 'success',
      data: { project: updatedProject }
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const project = await ProjectService.getProjectById(id);

    if (!project) {
      return next(new AppError('Không tìm thấy dự án để xoá', 404));
    }

    // Kiểm tra quyền: Chỉ owner mới được delete
    if (!checkIsOwner(project, req.user._id)) {
      return next(new AppError('Chỉ người tạo dự án mới có quyền xoá dự án này', 403));
    }

    await ProjectService.deleteProject(id);

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    next(error);
  }
};
