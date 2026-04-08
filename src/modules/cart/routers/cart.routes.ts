import { Router } from 'express';
import { authenticate, authorize } from '../../../auth/auth.middleware';
import { validate } from '../../../middlwares/validate';
import {
  addToCart,
  removeFromCart,
  updateCartQuantity,
  getCart,
  clearCart,
  getCartSummary,
} from '../controller/cart.controller';
import {
  addToCartSchema,
  removeFromCartSchema,
  updateCartQuantitySchema,
  getCartSchema,
  clearCartSchema,
  getCartSummarySchema,
} from '../validations/cart.validations';

const CartRouter = Router();

// Get user's cart
CartRouter.route('/').get(
  authenticate,
  authorize('admin', 'user'),
  validate(getCartSchema),
  getCart
);

// Add book to cart
CartRouter.route('/add').post(
  authenticate,
  authorize('admin', 'user'),
  validate(addToCartSchema),
  addToCart
);

// Remove book from cart
CartRouter.route('/remove').post(
  authenticate,
  authorize('admin', 'user'),
  validate(removeFromCartSchema),
  removeFromCart
);

// Update cart item quantity
CartRouter.route('/update-quantity').put(
  authenticate,
  authorize('admin', 'user'),
  validate(updateCartQuantitySchema),
  updateCartQuantity
);

// Clear entire cart
CartRouter.route('/clear').delete(
  authenticate,
  authorize('admin', 'user'),
  validate(clearCartSchema),
  clearCart
);

// Get cart summary (totals)
CartRouter.route('/summary').get(
  authenticate,
  authorize('admin', 'user'),
  validate(getCartSummarySchema),
  getCartSummary
);

export default CartRouter;
