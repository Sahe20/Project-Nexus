import { Link } from "react-router-dom";

export default function ProductCard({product}) {
  return (
    <Link to={`/product/${product.id}`} className="product-card block bg-white rounded-xl overflow-hidden shadow-md focus:outline-none">
      <div className="h-40 bg-slate-100 flex items-center justify-center">
        <img src={product.imageUrl || 'https://placehold.co/600x400?text=Image'} alt={product.name} className="w-full h-full object-cover" />
      </div>

      <div className="p-3">
        <div className="flex items-baseline justify-between">
          <h3 className="font-bold text-lg">{product.name}</h3>
          <div className="text-sm font-semibold text-[var(--green-primary)]">₵{product.price}</div>
        </div>
        <p className="text-sm text-slate-600 mt-2 line-clamp-2">{product.description || 'Tap for details'}</p>
      </div>
    </Link>
  )
}
