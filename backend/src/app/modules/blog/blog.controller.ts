import { Request, Response } from 'express';
import { BlogService } from './blog.service';
import { uploadImage, deleteImage } from '../../utils/cloudinary';

const getAllBlogs = async (req: Request, res: Response) => {
  try {
    const blogs = await BlogService.getAllBlogs();
    res.json({ success: true, data: blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getAllBlogsAdmin = async (req: Request, res: Response) => {
  try {
    const blogs = await BlogService.getAllBlogsAdmin();
    res.json({ success: true, data: blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getBlogById = async (req: Request, res: Response) => {
  try {
    const blog = await BlogService.getBlogById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const createBlog = async (req: Request, res: Response) => {
  try {
    let imageData = {};
    if (req.file) {
      const uploaded = await uploadImage(req.file.path, 'portfolio/blogs');
      imageData = { image: uploaded.url, imagePublicId: uploaded.public_id };
    }
    const blog = await BlogService.createBlog({ ...req.body, ...imageData });
    res.status(201).json({ success: true, data: blog });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const updateBlog = async (req: Request, res: Response) => {
  try {
    let imageData = {};
    if (req.file) {
      const uploaded = await uploadImage(req.file.path, 'portfolio/blogs');
      imageData = { image: uploaded.url, imagePublicId: uploaded.public_id };
    }
    const blog = await BlogService.updateBlog(req.params.id, { ...req.body, ...imageData });
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const deleteBlog = async (req: Request, res: Response) => {
  try {
    const blog = await BlogService.getBlogById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    if (blog.imagePublicId) await deleteImage(blog.imagePublicId);
    await BlogService.deleteBlog(req.params.id);
    res.json({ success: true, message: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const BlogController = {
  getAllBlogs,
  getAllBlogsAdmin,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
};
