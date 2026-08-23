import type { Product } from "@/Types/products";

const BASE_URL = "https://fakestoreapi.com";

export async function fetchProducts(): Promise<Product[]> {
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) {
        throw new Error(`Failed to fetch products: ${res.status}`);
    }
    return res.json();
}
export async function fetchCategories(): Promise<string[]> {
    const res = await fetch(`${BASE_URL}/products/categories`);
    if (!res.ok) {
        throw new Error(`Failed to fetch product: ${res.status}`);
    }
    return res.json();
}
export async function fetchProductById(id: number): Promise<Product> {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) {
        throw new Error(`Failed to fetch product: ${res.status}`);
    }
    return res.json();
}