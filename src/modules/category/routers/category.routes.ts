import { Router } from 'express';
import { authenticate, authorize } from '../../../auth/auth.middleware';
import { validate } from '../../../middlwares/validate';
import {
  getAllCategories,
  getCategoryById,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controller/category.controller';
import {
  createCategorySchema,
  updateCategorySchema,
  getCategorySchema,
  getCategoryBySlugSchema,
  deleteCategorySchema,
} from '../validations/category.validations';

const CategoryRouter = Router();

// Get all categories (public)
CategoryRouter.route('/').get(getAllCategories);

// Create category (admin only)
CategoryRouter.route('/').post(
  authenticate,
  authorize('admin'),
  validate(createCategorySchema),
  createCategory
);

// Get category by ID
CategoryRouter.route('/:id').get(
  validate(getCategorySchema),
  getCategoryById
);

// Get category by slug
CategoryRouter.route('/slug/:slug').get(
  validate(getCategoryBySlugSchema),
  getCategoryBySlug
);

// Update category (admin only)
CategoryRouter.route('/:id').put(
  authenticate,
  authorize('admin'),
  validate(updateCategorySchema),
  updateCategory
);

// Delete category (admin only)
CategoryRouter.route('/:id').delete(
  authenticate,
  authorize('admin'),
  validate(deleteCategorySchema),
  deleteCategory
);

export default CategoryRouter;
