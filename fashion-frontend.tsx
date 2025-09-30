import React, { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, Heart, Star, ArrowRight, Menu, X, Search, Filter } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8080/api';

// Navbar Component
const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'outfits', label: 'Outfit Suggestions' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => setCurrentPage('home')}
          >
            <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Aanya Fashion
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${currentPage === item.id
                    ? 'bg-purple-100 text-purple-700 shadow-md'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Shopping Bag */}
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-lg text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300">
              <ShoppingBag className="w-6 h-6" />
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:text-purple-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-purple-100 animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${currentPage === item.id
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// Home Page Component
const Home = ({ setCurrentPage }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
              Fashion
              <span className="block bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
                Redefined
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover your perfect style with AI-powered outfit suggestions and curated fashion collections
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setCurrentPage('products')}
                className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Shop Now
                <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => setCurrentPage('outfits')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                Get Style Suggestions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Aanya Fashion?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the future of fashion with our innovative features
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Sparkles className="w-12 h-12 text-purple-600" />,
                title: "AI-Powered Suggestions",
                description: "Get personalized outfit recommendations based on latest trends and your style preferences"
              },
              {
                icon: <Heart className="w-12 h-12 text-pink-600" />,
                title: "Curated Collections",
                description: "Handpicked fashion items from top designers and emerging brands worldwide"
              },
              {
                icon: <Star className="w-12 h-12 text-yellow-500" />,
                title: "Premium Quality",
                description: "Only the finest materials and craftsmanship in every piece we offer"
              }
            ].map((feature, index) => (
              <div key={index} className="group p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// Products Page Component
const Products = ({ setCurrentPage, setSelectedProduct }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      // Mock data for demonstration
      setProducts([
        { id: 1, name: "Premium Cotton T-Shirt", price: 49.99, imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", description: "Comfortable and stylish cotton t-shirt" },
        { id: 2, name: "Designer Jeans", price: 89.99, imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400", description: "Premium denim jeans with perfect fit" },
        { id: 3, name: "Classic Sneakers", price: 129.99, imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400", description: "Comfortable and trendy sneakers" },
        { id: 4, name: "Elegant Blazer", price: 199.99, imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400", description: "Professional blazer for formal occasions" },
        { id: 5, name: "Formal Pants", price: 79.99, imageUrl: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400", description: "Elegant formal pants" },
        { id: 6, name: "Leather Shoes", price: 159.99, imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400", description: "Premium leather dress shoes" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Collection</h1>
          <p className="text-xl text-gray-600">Discover the latest trends and timeless classics</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
            />
          </div>
          <button className="flex items-center space-x-2 px-6 py-3 bg-purple-100 text-purple-700 rounded-xl hover:bg-purple-200 transition-colors duration-300">
            <Filter className="w-5 h-5" />
            <span>Filter</span>
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
              onClick={() => {
                setSelectedProduct(product);
                setCurrentPage('product-detail');
              }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.imageUrl || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400'}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white">
                  <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
                </button>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-purple-600">${product.price}</span>
                  <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-md transition-all duration-300 opacity-0 group-hover:opacity-100">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No products found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Product Detail Component
const ProductDetail = ({ product, setCurrentPage }) => {
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Product not found</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => setCurrentPage('products')}
          className="mb-6 flex items-center space-x-2 text-purple-600 hover:text-purple-700 transition-colors"
        >
          <ArrowRight className="w-5 h-5 rotate-180" />
          <span>Back to Products</span>
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative">
            <img
              src={product.imageUrl || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600'}
              alt={product.name}
              className="w-full h-96 md:h-full object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <p className="text-3xl font-bold text-purple-600">${product.price}</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                <div className="flex space-x-2">
                  {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                    <button
                      key={size}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:border-purple-500 hover:text-purple-600 transition-colors"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <input
                  type="number"
                  min="1"
                  defaultValue="1"
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex space-x-4">
              <button className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300">
                Add to Cart
              </button>
              <button className="px-6 py-4 border border-purple-600 text-purple-600 rounded-xl hover:bg-purple-50 transition-colors">
                <Heart className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Outfit Suggestions Component
const OutfitSuggestions = ({ setCurrentPage, setSelectedProduct }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState('');
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  const styles = ['Casual', 'Formal', 'Business', 'Party', 'Sports', 'Bohemian'];

  useEffect(() => {
    // Fetch products for display
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (error) {
      // Mock products
      setProducts([
        { id: 1, name: "Premium Cotton T-Shirt", price: 49.99, imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300" },
        { id: 2, name: "Designer Jeans", price: 89.99, imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300" },
        { id: 3, name: "Classic Sneakers", price: 129.99, imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300" },
        { id: 4, name: "Elegant Blazer", price: 199.99, imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300" },
        { id: 5, name: "Formal Pants", price: 79.99, imageUrl: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300" },
        { id: 6, name: "Leather Shoes", price: 159.99, imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300" }
      ]);
    }
  };

  const handleStyleSelect = async (style) => {
    setSelectedStyle(style);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/outfits/suggest?style=${style}`);
      if (response.ok) {
        const data = await response.json();
        setSuggestions([data]);
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      // Mock suggestions
      const mockSuggestions = {
        'Casual': { style: 'Casual', productIds: '1,2,3', description: 'Perfect for weekend outings - comfortable t-shirt with stylish jeans and trendy sneakers' },
        'Formal': { style: 'Formal', productIds: '4,5,6', description: 'Professional look for business meetings - elegant blazer with formal pants and leather shoes' },
      };
      setSuggestions([mockSuggestions[style] || mockSuggestions['Casual']]);
    } finally {
      setLoading(false);
    }
  };

  const getProductsByIds = (productIds) => {
    const ids = productIds.split(',').map(id => parseInt(id.trim()));
    return products.filter(product => ids.includes(product.id));
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Outfit Suggestions</h1>
          <p className="text-xl text-gray-600">Discover your perfect style with our intelligent recommendations</p>
        </div>

        {/* Style Selection */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Choose Your Style</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {styles.map((style) => (
              <button
                key={style}
                onClick={() => handleStyleSelect(style)}
                className={`p-4 rounded-xl border-2 font-semibold transition-all duration-300 ${selectedStyle === style
                    ? 'border-purple-500 bg-purple-100 text-purple-700 shadow-md'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        )}

        {/* Suggestions */}
        {suggestions.length > 0 && !loading && (
          <div className="space-y-8">
            {suggestions.map((suggestion, index) => {
              const suggestedProducts = getProductsByIds(suggestion.productIds);

              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{suggestion.style} Look</h3>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">{suggestion.description}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {suggestedProducts.map((product) => (
                      <div
                        key={product.id}
                        className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 hover:shadow-md transition-all duration-300 cursor-pointer"
                        onClick={() => {
                          setSelectedProduct(product);
                          setCurrentPage('product-detail');
                        }}
                      >
                        <div className="relative mb-4">
                          <img
                            src={product.imageUrl || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300'}
                            alt={product.name}
                            className="w-full h-40 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-2">{product.name}</h4>
                        <p className="text-lg font-bold text-purple-600">${product.price}</p>
                      </div>
                    ))}
                  </div>

                  <div className="text-center mt-8">
                    <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300">
                      Shop This Look
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && suggestions.length === 0 && selectedStyle && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No suggestions found for this style. Please try another style.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'products':
        return <Products setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />;
      case 'product-detail':
        return <ProductDetail product={selectedProduct} setCurrentPage={setCurrentPage} />;
      case 'outfits':
        return <OutfitSuggestions setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="pt-16">
        {renderPage()}
      </main>

      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default App;