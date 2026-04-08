export interface BookInterface {
  _id?: string;
  name: string;
  author: string;
  publisher: string;
  quantity: number;
  price: number;
  category: string;
  language: string;
  images: string[];
  publishedDate: string;
  description?: string;
}
