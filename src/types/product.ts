export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: "burger" | "side" | "drink" | "dessert";
}
