// Frontend Routes
export const ROUTES = {
  HOME: '/',
  SEARCH: '/find',
  VIEW: '/view/:productId',
};

// API Endpoints
export const API_ENDPOINTS = {
  // Get all products (can append ?limit=100)
  GET_PRODUCTS: '/products',
  
  // Search products (can append ?q=query)
  SEARCH_PRODUCTS: '/products/search',
  
  // Single product detail (prompt asks to use /product/{{productId}})
  // We can use either '/product' or '/products' because both are supported by DummyJSON
  GET_PRODUCT_DETAIL: '/product',
};
