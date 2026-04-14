import Project, { IProject } from "./project.model";

const createProject = async (data: Partial<IProject>) => Project.create(data);
const getAllProjects = async () =>
  Project.find().sort({ order: 1, createdAt: -1 });
const getFeaturedProjects = async () =>
  Project.find({ featured: true }).sort({ order: 1 }).limit(3);
const getProjectById = async (id: string) => Project.findById(id);
const updateProject = async (id: string, data: Partial<IProject>) =>
  Project.findByIdAndUpdate(id, data, { new: true });
const deleteProject = async (id: string) => Project.findByIdAndDelete(id);

export const ProjectService = {
  getAllProjects,
  getFeaturedProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
