"use client";

import { useProducts } from "@/hooks/use-products";
import { useState } from "react";
import { ProductModal } from "@/components/product/product-modal";
import type { Product } from "@/types/product";

export default function Home() {
  const { data, deleteMutation, editMutation } = useProducts();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  return (
    <main>
      <h1>Cardápio</h1>
      <section>
        <ul>
          {data?.map((product) => (
            <li key={product.id}>
              <article>
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <p>{product.price}</p>
                <button onClick={() => setEditingProduct(product)}>
                  Edit Product
                </button>
                <button onClick={() => deleteMutation.mutate(product.id)}>
                  Remover Product
                </button>
              </article>
            </li>
          ))}
        </ul>
        {editingProduct ? (
          <ProductModal
            product={editingProduct}
            onClose={() => setEditingProduct(null)}
          />
        ) : null}
      </section>
    </main>
  );
}
