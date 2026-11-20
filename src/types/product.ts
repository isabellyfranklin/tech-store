export interface Product {
  id: number;
  thumbnail: string;
  title: string;
  brand?: string;
  rating: number;
  price: number;
  discountPercentage: number;
  stock: number;
}