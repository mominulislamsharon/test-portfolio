import { Request, Response } from 'express';
import { ProjectService } from './project.service';
import { uploadImage, deleteImage } from '../../utils/cloudinary';

const createProject = async (req: Request, res: Response) => {
  try {
    let imageData = {};
    if (req.file) {
      const uploaded = await uploadImage(req.file.path, 'portfolio/projects');
      imageData = { image: uploaded.url, imagePublicId: uploaded.public_id };
    }
    // techStack comes as comma-separated string from form-data
    const techStack = req.body.techStack ? req.body.techStack.split(',').map((t: string) => t.trim()) : [];
    const project = await ProjectService.createProject({ ...req.body, techStack, ...imageData });
    res.status(201).json({ success: true, data: project });
  } catch { res.status(500).json({ success: false, message: 'Server error' }); }
};


const getAllProjects = async (_req: Request, res: Response) => {
  try {
    const projects = await ProjectService.getAllProjects();
    res.json({ success: true, data: projects });
  } catch { res.status(500).json({ success: false, message: 'Server error' }); }
};

const getFeatured = async (_req: Request, res: Response) => {
  try {
    const projects = await ProjectService.getFeaturedProjects();
    res.json({ success: true, data: projects });
  } catch { res.status(500).json({ success: false, message: 'Server error' }); }
};

const getProjectById = async (req: Request, res: Response) => {
  try {
    const project = await ProjectService.getProjectById(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: project });
  } catch { res.status(500).json({ success: false, message: 'Server error' }); }
};



const updateProject = async (req: Request, res: Response) => {
  try {
    let imageData = {};
    if (req.file) {
      const uploaded = await uploadImage(req.file.path, 'portfolio/projects');
      imageData = { image: uploaded.url, imagePublicId: uploaded.public_id };
    }
    const techStack = req.body.techStack ? req.body.techStack.split(',').map((t: string) => t.trim()) : undefined;
    const update = { ...req.body, ...imageData, ...(techStack && { techStack }) };
    const project = await ProjectService.updateProject(req.params.id, update);
    if (!project) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: project });
  } catch { res.status(500).json({ success: false, message: 'Server error' }); }
};

const deleteProject = async (req: Request, res: Response) => {
  try {
    const project = await ProjectService.getProjectById(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Not found' });
    if (project.imagePublicId) await deleteImage(project.imagePublicId);
    await ProjectService.deleteProject(req.params.id);
    res.json({ success: true, message: 'Project deleted' });
  } catch { res.status(500).json({ success: false, message: 'Server error' }); }
};

export const ProjectController = {
  getAllProjects, getFeatured, getProjectById, createProject, updateProject, deleteProject,
};
