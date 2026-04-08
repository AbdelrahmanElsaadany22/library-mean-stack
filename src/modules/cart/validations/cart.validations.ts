import Joi from 'joi';

export const addToCartSchema = Joi.object({
  body: {
    bookId: Joi.string().required(),
    quantity: Joi.number().min(1).default(1),
    userId: Joi.string(),
  },
  params: {},
  query: {},
});

export const removeFromCartSchema = Joi.object({
  body: {
    bookId: Joi.string().required(),
    userId: Joi.string(),
  },
  params: {},
  query: {},
});

export const updateCartQuantitySchema = Joi.object({
  body: {
    bookId: Joi.string().required(),
    quantity: Joi.number().min(1).required(),
    userId: Joi.string(),
  },
  params: {},
  query: {},
});

export const getCartSchema = Joi.object({
  body: {
    userId: Joi.string(),
  },
  params: {},
  query: {},
});

export const clearCartSchema = Joi.object({
  body: {
    userId: Joi.string(),
  },
  params: {},
  query: {},
});

export const getCartSummarySchema = Joi.object({
  body: {
    userId: Joi.string(),
  },
  params: {},
  query: {},
});
