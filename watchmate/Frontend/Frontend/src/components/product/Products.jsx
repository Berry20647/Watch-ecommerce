import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { FaCartPlus, FaHeart, FaFilter } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { useNavigate, useLocation } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

const backendURL = "http://localhost:3000";

const ProductCard = ({ product, isBookmarked, onToggleBookmark }) => {
  const navigate = useNavigate();
  const { user, fetchCartCount } = useContext(UserContext);
  const token = localStorage.getItem("token");

  if (!product || !Array.isArray(product.imageCombinations)) {
    console.warn("Invalid product data:", product);
    return null;
  }

  const defaultCombo =
    product.imageCombinations.find(
      (combo) => combo.dialColor === "black" && combo.bandColor === "black"
    ) || product.imageCombinations[0];

  const imageUrl = defaultCombo?.imageUrl?.startsWith("/")
    ? `${backendURL}${defaultCombo.imageUrl}`
    : defaultCombo?.imageUrl;

  const handleCardClick = () => {
    navigate(`/product/${product._id}`);
  };

  const handleBookmarkClick = (e) => {
    e.stopPropagation();
    onToggleBookmark(product._id);
  };

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!user) {
      toast.error("Please login to buy");
      setTimeout(() => {
        navigate("/login");
      }, 1000);
      return;
    }

    try {
      await axios.post(
        `${backendURL}/api/bookings`,
        {
          productId: product._id,
          quantity: 1,
          productImage: defaultCombo?.imageUrl || "",
          productShortName: product.shortName,
          price: product.discountPrice || product.price,
          dialColor: defaultCombo?.dialColor || null,
          bandColor: defaultCombo?.bandColor || null,
          addressOne: null,
          country: null,
          number: null,
          paymentType: null,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Product added to cart");
      fetchCartCount();
    } catch (err) {
      console.error("Booking failed:", err);
      toast.error("Failed to add to cart");
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="card-modern relative group w-full max-w-[260px] mx-0 cursor-pointer overflow-hidden"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-gold-light/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
        <img
          src={imageUrl}
          alt={product.shortName}
          className="rounded-xl mx-auto w-[180px] h-[180px] object-contain relative z-10 group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
          <button
            className="bg-gold text-white p-2.5 rounded-full hover:bg-gold-dark transition-all duration-300"
            onClick={handleAddToCart}
          >
            <FaCartPlus />
          </button>
          <button
            onClick={handleBookmarkClick}
            className={`p-2.5 rounded-full transition-all duration-300 ${
              isBookmarked 
                ? "bg-gold text-white" 
                : "bg-dark-700 text-light-200 border border-dark-600 hover:border-gold"
            }`}
            aria-label={isBookmarked ? "Remove from favorites" : "Add to favorites"}
          >
            <FaHeart />
          </button>
        </div>
      </div>

      <div className="text-center mt-5 space-y-2 relative z-10">
        <h3 className="text-base font-semibold text-light-100">{product.shortName}</h3>
        <div className="text-gold text-sm flex justify-center gap-0.5">{"★".repeat(product.rating || 4)}</div>
        <div className="text-base font-medium">
          {product.discountPrice ? (
            <>
              <span className="line-through text-dark-500 mr-2">
                RS{product.price.toFixed(2)}
              </span>
              <span className="text-gradient font-bold text-lg">
                RS{product.discountPrice.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-gradient font-bold text-lg">
              RS{product.price.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const Product = () => {
  const { user } = useContext(UserContext);
  const [products, setProducts] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [priceRange, setPriceRange] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const location = useLocation();
  const token = localStorage.getItem("token");

  const searchQuery =
    new URLSearchParams(location.search).get("search")?.toLowerCase() || "";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const start = Date.now();

        const res = await axios.get(`${backendURL}/api/products`);
        setProducts(res.data);

        const prices = res.data.map((p) => p.discountPrice || p.price);
        const max = Math.max(...prices);
        setMaxPrice(max);
        setPriceRange(max);

        const uniqueCategories = [...new Set(res.data.map((p) => p.type))];
        setCategories(uniqueCategories);

        // Force minimum 1.5s loading duration
        const elapsed = Date.now() - start;
        const delay = Math.max(1500 - elapsed, 0);
        setTimeout(() => {
          setLoading(false);
        }, delay);
      } catch (err) {
        console.error("Failed to fetch products:", err.message);
        setLoading(false);
      }
    };

    const fetchBookmarks = async () => {
      if (!user) return;
      try {
        const res = await axios.get(`${backendURL}/api/bookmarks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const ids = new Set(res.data.map((product) => product._id));
        setBookmarkedIds(ids);
      } catch (err) {
        console.error("Failed to fetch bookmarks:", err.message);
      }
    };

    fetchProducts();
    fetchBookmarks();
  }, [user, token]);

  const toggleBookmark = async (productId) => {
    if (!user) {
      toast.error("Please login to bookmark products");
      setTimeout(() => navigate("/login"), 1000);
      return;
    }

    try {
      const res = await axios.post(
        `${backendURL}/api/bookmarks/${productId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.message === "Product bookmarked") {
        setBookmarkedIds((prev) => new Set(prev).add(productId));
        toast.success("Product added to favorites");
      } else if (res.data.message === "Bookmark removed") {
        setBookmarkedIds((prev) => {
          const newSet = new Set(prev);
          newSet.delete(productId);
          return newSet;
        });
        toast.success("Product removed from favorites");
      }
    } catch (err) {
      toast.error("Failed to update favorites");
      console.error(err);
    }
  };

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === "All" || product.type === selectedCategory;
    const stockMatch = !inStockOnly || product.inStock;
    const price = product.discountPrice || product.price;
    const priceMatch = price <= priceRange;
    const nameMatch = product.shortName.toLowerCase().includes(searchQuery);
    return categoryMatch && stockMatch && priceMatch && nameMatch;
  });

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-10 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Sidebar Filters */}
          <aside className="space-y-6 bg-white rounded-lg p-6 border border-dark-600 sticky top-24 shadow-sm">
            <div className="flex items-center gap-2 text-xl font-semibold text-gradient">
              <FaFilter />
              <span>Filters</span>
            </div>

            {/* Applied Filters */}
            <div>
              <h4 className="text-lg font-semibold border-b border-dark-600 pb-3 mb-4 text-light-100">
                Applied Filters
              </h4>
              <div className="flex flex-wrap gap-2 text-sm">
                {selectedCategory !== "All" && (
                  <span className="bg-dark-700 border border-primary/30 text-primary px-3 py-1.5 rounded-full">
                    {selectedCategory}
                  </span>
                )}
                {inStockOnly && (
                  <span className="bg-dark-700 border border-secondary/30 text-secondary px-3 py-1.5 rounded-full">
                    In Stock
                  </span>
                )}
                {searchQuery && (
                  <span className="bg-dark-700 border border-accent/30 text-accent px-3 py-1.5 rounded-full">
                    Search: {searchQuery}
                  </span>
                )}
                <span
                  className="text-primary cursor-pointer hover:text-secondary transition-colors font-medium"
                  onClick={() => {
                    setSelectedCategory("All");
                    setInStockOnly(false);
                    setPriceRange(maxPrice);
                  }}
                >
                  Clear All
                </span>
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <h4 className="text-lg font-semibold mb-3 text-light-100">Category</h4>
              <div className="space-y-2.5 text-sm">
                {["All", ...categories].map((cat) => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer text-light-200 hover:text-primary transition-colors">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                      className="accent-primary"
                    />
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            {/* Stock Status Filter */}
            <div>
              <h4 className="text-lg font-semibold mb-3 text-light-100">Stock Status</h4>
              <label className="flex items-center gap-3 text-sm cursor-pointer text-light-200 hover:text-primary transition-colors">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={() => setInStockOnly(!inStockOnly)}
                  className="accent-primary"
                />
                In Stock
              </label>
            </div>

            {/* Price Range Filter */}
            <div>
              <h4 className="text-lg font-semibold mb-3 text-light-100">
                Max Price: RS{priceRange}
              </h4>
              <input
                type="range"
                min="100"
                max={maxPrice}
                step="100"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
          </aside>

          {/* Product Grid or Loading */}
          <div>
            {loading ? (
              <div className="text-center w-full py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-dark-600 border-t-primary mx-auto"></div>
                <p className="mt-6 text-light-300">Loading products...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <p className="text-light-300 text-center py-20">No products match the selected filters.</p>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    isBookmarked={bookmarkedIds.has(product._id)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;
