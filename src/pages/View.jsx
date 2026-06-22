import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ArrowLeft, ShieldCheck, Truck, RefreshCw, ShoppingCart, Percent, Box } from 'lucide-react';
import axiosInstance from '../API/axiosInstance';
import { API_ENDPOINTS } from '../constant/endpoints';
import { errorToast, successToast } from '../utils/toast';
import Button from '../component/ui/Button';

const View = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  useEffect(() => {
    const fetchProductDetail = async () => {
      setLoading(true);
      try {
        // Fetch product detail using /product/{{productId}}
        const response = await axiosInstance.get(
          `${API_ENDPOINTS.GET_PRODUCT_DETAIL}/${productId}`
        );
        
        if (response.data) {
          setProduct(response.data);
          // Set initial active image to the first in the list (or thumbnail)
          if (response.data.images && response.data.images.length > 0) {
            setActiveImage(response.data.images[0]);
          } else {
            setActiveImage(response.data.thumbnail);
          }
        } else {
          throw new Error('Product not found');
        }
      } catch (error) {
        console.error('Error fetching product details:', error);
        errorToast(error.response?.data?.message || error.message || 'Failed to fetch product details');
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProductDetail();
    }
  }, [productId]);

  const handleAddToCart = () => {
    successToast(`Added ${selectedQuantity} item(s) of "${product.title}" to cart (Demo)`);
  };

  if (loading) {
    return (
      <div className="glass rounded-2xl p-8 border border-slate-800 animate-pulse space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-square bg-slate-800 rounded-xl" />
          <div className="space-y-6">
            <div className="h-8 bg-slate-800 rounded w-3/4" />
            <div className="h-4 bg-slate-800 rounded w-1/4" />
            <div className="h-20 bg-slate-800 rounded" />
            <div className="h-10 bg-slate-800 rounded w-1/3" />
            <div className="h-12 bg-slate-800 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="glass rounded-xl p-12 text-center max-w-md mx-auto border border-slate-800 space-y-4">
        <h3 className="text-xl font-bold text-white">Product not found</h3>
        <p className="text-slate-400 text-sm">
          We couldn't retrieve the details for this product.
        </p>
        <Button variant="primary" onClick={() => navigate('/')}>
          Back to Home
        </Button>
      </div>
    );
  }

  // Calculate discount values
  const originalPrice = product.price / (1 - product.discountPercentage / 100);
  const savings = originalPrice - product.price;

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
      </div>

      {/* Product Presentation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square rounded-2xl bg-slate-900 border border-slate-800/80 p-6 flex items-center justify-center relative overflow-hidden shadow-inner">
            <img
              src={activeImage}
              alt={product.title}
              className="object-contain max-h-full max-w-full transition-all duration-300 transform hover:scale-105"
            />
            {product.discountPercentage > 0 && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center gap-1 shadow-md shadow-rose-950/20">
                <Percent className="w-3 h-3" />
                {Math.round(product.discountPercentage)}% Off
              </span>
            )}
          </div>

          {/* Thumbnail Carousel */}
          {product.images && product.images.length > 1 && (
            <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-lg p-2 bg-slate-900 border overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-200 shrink-0 ${
                    activeImage === img
                      ? 'border-indigo-500 ring-2 ring-indigo-500/20 scale-95'
                      : 'border-slate-800 hover:border-slate-700 hover:scale-102'
                  }`}
                >
                  <img src={img} alt={`${product.title} ${idx + 1}`} className="object-contain max-h-full max-w-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Information */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            {/* Category and Brand */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              <span>{product.brand || 'Generic'}</span>
              <span className="text-slate-650">•</span>
              <span className="text-slate-400">{product.category}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {product.title}
            </h1>

            {/* Rating & Stock */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="font-bold text-slate-200">{product.rating.toFixed(2)}</span>
                <span className="text-slate-500 text-xs">/ 5.0</span>
              </div>
              <span className="text-slate-600">|</span>
              <div className="flex items-center gap-1.5 text-slate-350">
                <Box className={`w-4 h-4 ${product.stock > 10 ? 'text-emerald-500' : 'text-amber-500'}`} />
                <span className="font-medium">
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>
            </div>
          </div>

          <hr className="border-slate-900" />

          {/* Price Block */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black text-white">
                ${product.price.toFixed(2)}
              </span>
              {product.discountPercentage > 0 && (
                <>
                  <span className="text-lg text-slate-500 line-through">
                    ${originalPrice.toFixed(2)}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                    Save ${savings.toFixed(2)}
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-slate-500">Local taxes and shipping calculated at checkout.</p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Product Description</h3>
            <p className="text-slate-350 text-sm font-light leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Interactive controls */}
          <div className="space-y-4 pt-4 border-t border-slate-900">
            {product.stock > 0 && (
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-slate-400">Quantity:</span>
                <div className="flex items-center border border-slate-800 bg-slate-900 rounded-lg overflow-hidden h-10">
                  <button
                    onClick={() => setSelectedQuantity(Math.max(1, selectedQuantity - 1))}
                    className="px-3 h-full hover:bg-slate-800 text-slate-400 font-bold transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 font-bold text-sm w-12 text-center text-white select-none">
                    {selectedQuantity}
                  </span>
                  <button
                    onClick={() => setSelectedQuantity(Math.min(product.stock, selectedQuantity + 1))}
                    className="px-3 h-full hover:bg-slate-800 text-slate-400 font-bold transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <Button
              variant="primary"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full flex items-center justify-center gap-2 py-3"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </Button>
          </div>

          {/* Value Props / Info Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="glass rounded-xl p-3 border-slate-850 flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Warranty</h4>
                <p className="text-[10px] text-slate-400">{product.warrantyInformation || '1-Year Warranty'}</p>
              </div>
            </div>
            <div className="glass rounded-xl p-3 border-slate-850 flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Shipping</h4>
                <p className="text-[10px] text-slate-400">{product.shippingInformation || 'Fast Delivery'}</p>
              </div>
            </div>
            <div className="glass rounded-xl p-3 border-slate-850 flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Returns</h4>
                <p className="text-[10px] text-slate-400">{product.returnPolicy || '30-Day Returns'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      {product.reviews && product.reviews.length > 0 && (
        <section className="space-y-4 pt-8 border-t border-slate-900">
          <h2 className="text-xl font-bold text-white tracking-tight">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.reviews.map((review, idx) => (
              <div key={idx} className="glass rounded-xl p-5 border-slate-900/60 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-200">{review.reviewerName}</span>
                    <div className="flex items-center text-amber-400 text-xs">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < review.rating ? 'fill-amber-400' : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-400 text-xs font-light italic">
                    "{review.comment}"
                  </p>
                </div>
                <div className="text-[10px] text-slate-500">
                  {new Date(review.date).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default View;
