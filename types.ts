export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface DishItem {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
}

export interface Testimonial {
  id: string;
  author: string;
  comment: string;
  rating: number;
}