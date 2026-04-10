import Project, { IProject } from '../models/project.model';

export const createProject = async (projectData: Partial<IProject>, ownerId: String) => {
    const newProject = new Project({
        ...projectData,
        owner: ownerId,
        members: [ownerId]
    });

    return await newProject.save();
};

export const getProjectByUser = async (userId: String) => {
    return await Project.find({
        $or: [{owner: userId}, {members: userId}]
    }).populate("owner", "name email")
}

export const getProjectById = async (projectId: string) => {
    return await Project.findById(projectId)
        .populate("owner", "name email")
        .populate("members", "name email");
};

export const updateProject = async (projectId: string, updateData: Partial<IProject>) => {
  return await Project.findByIdAndUpdate(projectId, updateData, {
    new: true, // Trả về bản ghi sau khi đã cập nhật
    runValidators: true // Đảm bảo các ràng buộc trong Schema vẫn được kiểm tra
  });
};

export const deleteProject = async (projectId: string) => {
  return await Project.findByIdAndDelete(projectId);
};