import { catchAsyncError } from '../../../utils/error.handler';
import { Request, Response } from 'express';
import CategoryModel, { ICategory } from '../model/category.model';

/**
 * Get all categories
 */
export const getAllCategories = catchAsyncError(
  async (req: Request, res: Response) => {
    const categories = await CategoryModel.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Categories retrieved successfully',
      categories,
    });
  }
);

/**
 * Get category by ID
 */
export const getCategoryById = catchAsyncError(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: 'Category ID is required' });
    }

    const category = await CategoryModel.findById(id);

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.status(200).json({
      message: 'Category retrieved successfully',
      category,
    });
  }
);

/**
 * Get category by slug
 */
export const getCategoryBySlug = catchAsyncError(
  async (req: Request, res: Response) => {
    const { slug } = req.params;

    if (!slug) {
      return res.status(400).json({ message: 'Category slug is required' });
    }

    const category = await CategoryModel.findOne({ slug });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.status(200).json({
      message: 'Category retrieved successfully',
      category,
    });
  }
);

/**
 * Create new category (Admin only)
 */
export const createCategory = catchAsyncError(
  async (req: Request, res: Response) => {
    const { name, description, icon, color } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    // Check if category already exists
    const existingCategory = await CategoryModel.findOne({
      name: new RegExp(`^${name}$`, 'i'),
    });

    if (existingCategory) {
      return res.status(400).json({ message: 'Category already exists' });
    }

    const category = await CategoryModel.create({
      name,
      description,
      icon: icon || '📚',
      color: color || '#5d3a1a',
    });

    res.status(201).json({
      message: 'Category created successfully',
      category,
    });
  }
);

/**
 * Update category (Admin only)
 */
export const updateCategory = catchAsyncError(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, description, icon, color } = req.body;

    if (!id) {
      return res.status(400).json({ message: 'Category ID is required' });
    }

    const category = await CategoryModel.findByIdAndUpdate(
      id,
      {
        name,
        description,
        icon,
        color,
      },
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.status(200).json({
      message: 'Category updated successfully',
      category,
    });
  }
);

/**
 * Delete category (Admin only)
 */
export const deleteCategory = catchAsyncError(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: 'Category ID is required' });
    }

    const category = await CategoryModel.findByIdAndDelete(id);

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.status(200).json({
      message: 'Category deleted successfully',
      category,
    });
  }
);
