export interface CartItem {
  bookId: any;
  bookName: string;
  quantity: number;
  price: number;
  _id: string;
  addedAt: string;
}

export interface CartInterface {
  _id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
  createdAt: string;
  updatedAt: string;
}
