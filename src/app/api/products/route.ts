import { NextRequest, NextResponse } from "next/server";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: "burger" | "side" | "drink" | "dessert";
}

let products: Product[] = [
  {
    id: 1,
    name: "X-Burguer Clássico",
    description: "Pão brioche, blend 180g, queijo cheddar, alface, tomate e molho especial",
    price: 22.9,
    category: "burger",
  },
  {
    id: 2,
    name: "Smash Burger Duplo",
    description: "Pão smash, 2x blend 90g prensado na chapa, queijo americano e cebola caramelizada",
    price: 28.5,
    category: "burger",
  },
  {
    id: 3,
    name: "Batata Frita Crocante",
    description: "Porção de batata frita sequinha com sal e orégano",
    price: 14.9,
    category: "side",
  },
  {
    id: 4,
    name: "Milkshake de Nutella",
    description: "Sorvete de baunilha batido com Nutella e calda de chocolate",
    price: 18.0,
    category: "dessert",
  },
  {
    id: 5,
    name: "Refrigerante 500ml",
    description: "Coca-Cola, Guaraná ou Fanta",
    price: 8.0,
    category: "drink",
  },
];

let nextId = 6;

// GET — listar todos ou buscar por ID
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const product = products.find((p) => p.id === Number(id));
    if (!product) {
      return NextResponse.json({ error: "Produto não encontrado" }, { status: 404 });
    }
    return NextResponse.json(product);
  }

  return NextResponse.json(products, { status: 200 });
}

// POST — criar produto
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, description, price, category } = body;

  if (!name || !description || price == null || !category) {
    return NextResponse.json({ error: "Campos obrigatórios: name, description, price, category" }, { status: 400 });
  }

  const newProduct: Product = {
    id: nextId++,
    name,
    description,
    price: Number(price),
    category,
  };

  products.push(newProduct);
  return NextResponse.json(newProduct, { status: 201 });
}

// PUT — atualizar produto (requisita ID na query)
export async function PUT(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID do produto é obrigatório" }, { status: 400 });
  }

  const body = await request.json();
  const index = products.findIndex((p) => p.id === Number(id));

  if (index === -1) {
    return NextResponse.json({ error: "Produto não encontrado" }, { status: 404 });
  }

  products[index] = { ...products[index], ...body, id: Number(id) };
  return NextResponse.json(products[index]);
}

// DELETE — remover produto (requisita ID na query)
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID do produto é obrigatório" }, { status: 400 });
  }

  const index = products.findIndex((p) => p.id === Number(id));

  if (index === -1) {
    return NextResponse.json({ error: "Produto não encontrado" }, { status: 404 });
  }

  const removed = products.splice(index, 1);
  return NextResponse.json({ message: "Produto removido", product: removed[0] });
}
