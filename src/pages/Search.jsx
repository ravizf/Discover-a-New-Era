import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Star, Inbox, ArrowLeft } from 'lucide-react';
import axiosInstance from '../API/axiosInstance';
import { API_ENDPOINTS } from '../constant/endpoints';
import { errorToast } from '../utils/toast';
import Button from '../component/ui/Button';

const Search = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearchResults = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get(
          `${API_ENDPOINTS.SEARCH_PRODUCTS}?q=${encodeURIComponent(query)}`
        );
        
        if (response.data && response.data.products) {
          setProducts(response.data.products);
        } else {
          throw new Error('Invalid products data structure');
        }
      } catch (error) {
        console.error('Error searching products:', error);
        errorToast(error.response?.data?.message || error.message || 'Failed to search products');
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Search Results</h2>
          <p className="text-slate-400 text-sm">
            {loading ? (
              'Searching...'
            ) : (
              `Found ${products.length} product(s) for "${query}"`
            )}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>
      </div>

      {loading ? (
        /* Skeletons */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {[...Array(5)].map((_, idx) => (
            <div key={idx} className="glass-card rounded-xl p-4 space-y-4 animate-pulse">
              <div className="aspect-square bg-slate-800 rounded-lg w-full" />
              <div className="h-4 bg-slate-800 rounded w-2/3" />
              <div className="h-4 bg-slate-800 rounded w-1/2" />
              <div className="h-6 bg-slate-800 rounded w-1/3 pt-2" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        /* Empty State */
        <div className="glass rounded-xl p-12 text-center max-w-lg mx-auto border border-slate-800 space-y-4 shadow-xl">
          <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <Inbox className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white">No products found</h3>
          <p className="text-slate-400 text-sm max-w-sm mx-auto">
            We couldn't find any products matching your search term. Try searching for something else like "phone", "watch", or "laptop".
          </p>
          <Button
            variant="primary"
            onClick={() => navigate('/')}
            className="mt-2"
          >
            Browse Collections
          </Button>
        </div>
      ) : (
        /* Products Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/view/${product.id}`)}
              className="glass-card rounded-xl p-4 flex flex-col justify-between cursor-pointer group"
            >
              <div className="space-y-3">
                {/* Thumbnail */}
                <div className="aspect-square rounded-lg overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center relative">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {product.discountPercentage > 0 && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">
                      -{Math.round(product.discountPercentage)}%
                    </span>
                  )}
                </div>

                {/* Brand / Category */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold tracking-wider uppercase">
                  <span>{product.brand || 'Generic'}</span>
                  <span className="text-indigo-400">{product.category}</span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-sm text-slate-100 line-clamp-2 group-hover:text-indigo-400 transition-colors">
                  {product.title}
                </h3>
              </div>

              {/* Pricing & Rating */}
              <div className="mt-4 pt-3 border-t border-slate-850 flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400 text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400 shrink-0" />
                  <span className="font-medium text-slate-350">{product.rating.toFixed(1)}</span>
                </div>
                
                <div className="text-right">
                  <span className="text-sm font-extrabold text-white">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
