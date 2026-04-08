export interface ReviewInterface {
  _id?: string;
  bookName: string;
  userEmail: string;
  bookId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AddReviewPayload {
  bookName: string;
  userEmail: string;
  rating: number;
  comment: string;
}

export interface DeleteReviewPayload {
  bookName: string;
  userEmail: string;
}
