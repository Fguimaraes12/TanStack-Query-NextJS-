import type { Product } from "@/types/product";

export const fetchProducts = async () => {
  const res = await fetch("/api/products");
  return res.json();
};

export const deleteProduct = async (id: number) => {
  const res = await fetch(`/api/products?id=${id}`, { method: "DELETE" });
  return res.json();
};

export const editProduct = async (product: Product) => {
  const res = await fetch(`/api/products?id=${product.id}`, {
    method: "PUT",
    body: JSON.stringify(product),
    headers: { "Content-Type": "application/json" },
  });
  return res.json();
};
