import { fetchCategories, fetchProducts } from "@/api/products";
import type { Product } from "@/Types/products";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface ProductContextValue {
  products: Product[];
  categories: string[];
  Loading: boolean;
  error: string | null;
  //filtering
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  sortOrder: "none" | "price-asc" | "price-desc";
  setSortOrder: (order: "none" | "price-asc" | "price-desc") => void;
  //deleved data
  filteredProduct: Product[];
}
const ProductContext = createContext<ProductContextValue | undefined>(
  undefined,
);
export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, SetProducts] = useState<Product[]>([]);
  const [categories, SetCatagories] = useState<string[]>([]);
  const [Loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState<
    "none" | "price-asc" | "price-desc"
  >("none");
  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);
        if (!cancelled) {
          SetProducts(productsData);
          SetCatagories(categoriesData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Something went worng");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProduct = useMemo(() => {
    let result = [...products];
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(term));
    }
    if (sortOrder === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }
    return result;
  }, [products, selectedCategory, searchTerm, sortOrder]);
  const value: ProductContextValue = {
    products,
    categories,
    Loading,
    error,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    sortOrder,
    setSortOrder,
    filteredProduct,
  };
  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
}

export function useProduct() {
  const ctx = useContext(ProductContext);
  if (!ctx) {
    throw new Error("useProduct must be used within ProductProvider");
  }
  return ctx;
}
