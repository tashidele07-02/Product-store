
import { useCart } from "@/context/CartContext";
import { useProduct } from "@/context/ProductContext";
import { ArrowLeft, Check, ShoppingBag, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";

function Rating({ rate, count }: { rate: number; count: number }) {
  const filledStars = Math.round(rate);

  return (
    <div className="flex items-center gap-2" aria-label={`${rate} out of 5 stars`}>
      <div className="flex text-amber-400" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className="h-5 w-5"
            fill={index < filledStars ? "currentColor" : "none"}
            strokeWidth={1.8}
          />
        ))}
      </div>
      <span className="font-semibold text-slate-800">{rate.toFixed(1)}</span>
      <span className="text-sm text-slate-500">({count} reviews)</span>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const { products, Loading, error } = useProduct();
  const { addToCart } = useCart();
  const product = products.find((item) => item.id === Number(id));

  if (Loading) {
    return <p className="mx-auto max-w-6xl p-6 text-slate-600">Loading product...</p>;
  }

  if (error) {
    return (
      <div className="mx-auto max-w-6xl p-6">
        <p className="text-red-600">Unable to load this product: {error}</p>
        <Link to="/" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-800 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to products
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl p-6">
        <h1 className="text-2xl font-bold text-slate-900">Product not found</h1>
        <p className="mt-2 text-slate-600">This product may have been removed or the link is incorrect.</p>
        <Link to="/" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">
          <ArrowLeft className="h-4 w-4" /> Browse products
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-950">
        <ArrowLeft className="h-4 w-4" /> Back to products
      </Link>

      <div className="grid gap-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
        <div className="flex min-h-80 items-center justify-center rounded-xl bg-slate-50 p-8 sm:min-h-112">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-80 max-w-full object-contain mix-blend-multiply"
          />
        </div>

        <div className="flex flex-col items-start">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-700">
            {product.category}
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">{product.title}</h1>
          <div className="mt-5"><Rating rate={product.rating.rate} count={product.rating.count} /></div>
          <p className="mt-6 text-3xl font-bold text-slate-950">${product.price.toFixed(2)}</p>
          <p className="mt-6 leading-7 text-slate-600">{product.description}</p>

          <button
            onClick={() => addToCart(product)}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-slate-700 sm:w-auto"
          >
            <ShoppingBag className="h-5 w-5" /> Add to cart
          </button>

          <div className="mt-7 grid w-full gap-3 border-t border-slate-200 pt-6 text-sm text-slate-600 sm:grid-cols-2">
            <p className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-600" /> Free shipping on orders over $50</p>
            <p className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-600" /> 30-day returns</p>
          </div>
        </div>
      </div>
    </section>
  );
}