import mongoose, { Document, Schema } from 'mongoose';

export interface ICartItem {
  bookId: mongoose.Types.ObjectId;
  bookName: string;
  quantity: number;
  price: number;
  addedAt: Date;
}

export interface ICart extends Document {
  userId: mongoose.Types.ObjectId;
  items: ICartItem[];
  totalPrice: number;
  totalItems: number;
  createdAt: Date;
  updatedAt: Date;
}

const cartItemSchema: Schema = new mongoose.Schema({
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true,
  },
  bookName: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
  price: {
    type: Number,
    required: true,
  },
  addedAt: {
    type: Date,
    default: Date.now,
  },
});

const cartSchema: Schema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    items: [cartItemSchema],
    totalPrice: {
      type: Number,
      default: 0,
    },
    totalItems: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Calculate totals before saving
cartSchema.pre('save', function (next) {
  this.totalItems = (this.items as ICartItem[]).reduce(
    (sum: number, item: ICartItem) => sum + item.quantity,
    0
  );
  this.totalPrice = (this.items as ICartItem[]).reduce(
    (sum: number, item: ICartItem) => sum + item.price * item.quantity,
    0
  );
  next();
});

const CartModel = mongoose.model<ICart>('Cart', cartSchema);

export default CartModel;
