import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Star, RefreshCw } from 'lucide-react';
import axiosInstance from '../API/axiosInstance';
import { API_ENDPOINTS } from '../constant/endpoints';
import { successToast, errorToast } from '../utils/toast';
import Button from '../component/ui/Button';

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchRandomProducts = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      // Fetch 100 products
      const response = await axiosInstance.get(`${API_ENDPOINTS.GET_PRODUCTS}?limit=100`);
      
      if (response.data && response.data.products) {
        // Pick 10 random products
        const allProducts = response.data.products;
        const shuffled = [...allProducts].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 10);
        
        setProducts(selected);
        
        if (isRefresh) {
          successToast('Successfully loaded 10 new random products!');
        }
      } else {
        throw new Error('Invalid products data structure');
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      errorToast(error.response?.data?.message || error.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRandomProducts();
  }, []);

  return (
    <div className="space-y-12">
      {/* Welcome Hero Section */}
      <section className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-950 to-purple-950 border border-slate-800/60 p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_100%)] pointer-events-none" />
        
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wider uppercase animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          Introducing TrendVibe
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Discover a New Era of{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
            Smart Shopping
          </span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto font-light leading-relaxed">
          Browse premium curated products, search through our extensive collection, and explore details with instant responsive interactions.
        </p>

        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Button 
            variant="primary" 
            onClick={() => fetchRandomProducts(true)} 
            disabled={loading || refreshing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh Products
          </Button>
        </div>
      </section>

      {/* Products Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Featured Collection</h2>
            <p className="text-slate-400 text-sm">Showing 10 randomly selected products just for you</p>
          </div>
        </div>

        {loading ? (
          /* Skeleton Loader */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {[...Array(10)].map((_, idx) => (
              <div key={idx} className="glass-card rounded-xl p-4 space-y-4 animate-pulse">
                <div className="aspect-square bg-slate-800 rounded-lg w-full" />
                <div className="h-4 bg-slate-800 rounded w-2/3" />
                <div className="h-4 bg-slate-800 rounded w-1/2" />
                <div className="h-6 bg-slate-800 rounded w-1/3 pt-2" />
              </div>
            ))}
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
                  {/* Product Thumbnail Container */}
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

                  {/* Brand & Category info */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold tracking-wider uppercase">
                    <span>{product.brand || 'Generic'}</span>
                    <span className="text-indigo-400">{product.category}</span>
                  </div>

                  {/* Product Title */}
                  <h3 className="font-bold text-sm text-slate-100 line-clamp-2 group-hover:text-indigo-400 transition-colors">
                    {product.title}
                  </h3>
                </div>

                {/* Rating & Pricing info */}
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
      </section>
    </div>
  );
};

export default Home;
