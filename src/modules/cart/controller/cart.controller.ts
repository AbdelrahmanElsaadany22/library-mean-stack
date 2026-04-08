import { catchAsyncError } from '../../../utils/error.handler';
import { Request, Response } from 'express';
import CartModel, { ICart, ICartItem } from '../model/cart.model';
import BookModel from '../../book/model/book.model';

const resolveUserId = (req: Request): string | undefined => {
  const user = (req as any).user;
  return user?.id || user?._id || req.body.userId;
};

/**
 * Get user's cart
 */
export const getCart = catchAsyncError(async (req: Request, res: Response) => {
  const userId = resolveUserId(req);

  if (!userId) {
    return res.status(400).json({ message: 'User ID is required' });
  }

  let cart = await CartModel.findOne({ userId }).populate('items.bookId');

  if (!cart) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  res.status(200).json({
    message: 'Cart retrieved successfully',
    cart,
  });
});

/**
 * Add book to cart
 */
export const addToCart = catchAsyncError(async (req: Request, res: Response) => {
  const userId = resolveUserId(req);
  const { bookId, quantity = 1 } = req.body;

  if (!userId) {
    return res.status(400).json({ message: 'User ID is required' });
  }

  if (!bookId) {
    return res.status(400).json({ message: 'Book ID is required' });
  }

  // Check if book exists
  const book = await BookModel.findById(bookId);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  // Check if book quantity is available
  if (book.quantity < quantity) {
    return res.status(400).json({
      message: `Insufficient quantity. Available: ${book.quantity}`,
    });
  }

  // Find or create cart
  let cart = await CartModel.findOne({ userId });

  if (!cart) {
    cart = await CartModel.create({
      userId,
      items: [
        {
          bookId,
          bookName: book.name,
          quantity,
          price: book.price,
        },
      ],
    });
  } else {
    // Check if book already exists in cart
    const existingItem = cart.items.find((item) => item.bookId.toString() === bookId.toString());

    if (existingItem) {
      // Update quantity if book already in cart
      existingItem.quantity += quantity;
    } else {
      // Add new item to cart
      cart.items.push({
        bookId,
        bookName: book.name,
        quantity,
        price: book.price,
        addedAt: new Date(),
      });
    }
  }

  await cart.save();

  res.status(200).json({
    message: 'Book added to cart successfully',
    cart,
  });
});

/**
 * Remove book from cart
 */
export const removeFromCart = catchAsyncError(
  async (req: Request, res: Response) => {
    const userId = resolveUserId(req);
    const { bookId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    if (!bookId) {
      return res.status(400).json({ message: 'Book ID is required' });
    }

    const cart = await CartModel.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.bookId.toString() === bookId.toString()
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Book not found in cart' });
    }

    cart.items.splice(itemIndex, 1);
    await cart.save();

    res.status(200).json({
      message: 'Book removed from cart successfully',
      cart,
    });
  }
);

/**
 * Update cart item quantity
 */
export const updateCartQuantity = catchAsyncError(
  async (req: Request, res: Response) => {
    const userId = resolveUserId(req);
    const { bookId, quantity } = req.body;

    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    if (!bookId) {
      return res.status(400).json({ message: 'Book ID is required' });
    }

    if (quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1' });
    }

    // Check if book exists and has sufficient quantity
    const book = await BookModel.findById(bookId);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.quantity < quantity) {
      return res.status(400).json({
        message: `Insufficient quantity. Available: ${book.quantity}`,
      });
    }

    const cart = await CartModel.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const cartItem = cart.items.find(
      (item) => item.bookId.toString() === bookId.toString()
    );

    if (!cartItem) {
      return res.status(404).json({ message: 'Book not found in cart' });
    }

    cartItem.quantity = quantity;
    await cart.save();

    res.status(200).json({
      message: 'Cart quantity updated successfully',
      cart,
    });
  }
);

/**
 * Clear entire cart
 */
export const clearCart = catchAsyncError(async (req: Request, res: Response) => {
  const userId = resolveUserId(req);

  if (!userId) {
    return res.status(400).json({ message: 'User ID is required' });
  }

  const cart = await CartModel.findOne({ userId });

  if (!cart) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  cart.items = [];
  await cart.save();

  res.status(200).json({
    message: 'Cart cleared successfully',
    cart,
  });
});

/**
 * Get cart summary (totals)
 */
export const getCartSummary = catchAsyncError(
  async (req: Request, res: Response) => {
    const userId = resolveUserId(req);

    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    const cart = await CartModel.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    res.status(200).json({
      message: 'Cart summary retrieved successfully',
      summary: {
        totalItems: cart.totalItems,
        totalPrice: cart.totalPrice,
        itemCount: cart.items.length,
      },
    });
  }
);
