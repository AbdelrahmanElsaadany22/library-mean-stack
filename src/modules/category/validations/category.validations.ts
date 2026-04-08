import Joi from 'joi';

export const createCategorySchema = Joi.object({
  body: {
    name: Joi.string().required(),
    description: Joi.string().optional(),
    icon: Joi.string().optional(),
    color: Joi.string().optional(),
  },
  params: {},
  query: {},
});

export const updateCategorySchema = Joi.object({
  body: {
    name: Joi.string().optional(),
    description: Joi.string().optional(),
    icon: Joi.string().optional(),
    color: Joi.string().optional(),
  },
  params: {
    id: Joi.string().required(),
  },
  query: {},
});

export const getCategorySchema = Joi.object({
  body: {},
  params: {
    id: Joi.string().required(),
  },
  query: {},
});

export const getCategoryBySlugSchema = Joi.object({
  body: {},
  params: {
    slug: Joi.string().required(),
  },
  query: {},
});

export const deleteCategorySchema = Joi.object({
  body: {},
  params: {
    id: Joi.string().required(),
  },
  query: {},
});
