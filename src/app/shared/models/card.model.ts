export interface CardItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  createdAt?: number; // Date.now()
}
