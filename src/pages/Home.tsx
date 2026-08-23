import Filterbar from '@/components/ui/ui/Filterbar';
import ProductCard from '@/components/ui/ui/ProductCard';
import { useProduct } from '@/context/ProductContext';

export default function Home() {
  const {Loading, error, filteredProduct} = useProduct();
  if (Loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading
    <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
  </div>
  }
  if (error) {
    return <div>Error: {error}</div>
  }
  return ( <div>
    <Filterbar />
    {filteredProduct.length === 0 ? (
      <div>No products found.</div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProduct.map((product) => (
          <ProductCard key={product.id} product={product}/>
        ))}
      </div>
    )}
  </div>
  )
}
