import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { FaCartPlus, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

const backendURL = "http://localhost:3000";

// --------- Product Card Component ---------
const ProductCard = ({ product, isBookmarked, onToggleBookmark, onAddToCart }) => {
  const navigate = useNavigate();

  const defaultImage = product.imageCombinations.find(
    (combo) => combo.dialColor === "black" && combo.bandColor === "black"
  )?.imageUrl;

  const imageUrl = defaultImage
    ? (defaultImage.startsWith("/") ? `${backendURL}${defaultImage}` : defaultImage)
    : product.imageCombinations.length > 0
    ? (product.imageCombinations[0].imageUrl.startsWith("/")
        ? `${backendURL}${product.imageCombinations[0].imageUrl}`
        : product.imageCombinations[0].imageUrl)
    : "";

  const handleCardClick = () => {
    navigate(`/product/${product._id}`);
  };

  const handleBookmarkClick = (e) => {
    e.stopPropagation();
    onToggleBookmark(product._id);
  };

  return (
    <div
      onClick={handleCardClick}
      className="card-modern relative group w-full max-w-[260px] mx-0 cursor-pointer overflow-hidden"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
        <img
          src={imageUrl}
          alt={product.shortName}
          className="rounded-xl mx-auto w-[180px] h-[180px] object-contain relative z-10 group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
          <button
            className="bg-gradient-to-r from-primary to-secondary text-white p-2.5 rounded-full hover:scale-110 transition-all duration-300 shadow-lg shadow-primary/50"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
          >
            <FaCartPlus />
          </button>
          <button
            onClick={handleBookmarkClick}
            className={`p-2.5 rounded-full hover:scale-110 transition-all duration-300 ${
              isBookmarked 
                ? "bg-gradient-to-r from-accent to-primary text-white shadow-lg shadow-accent/50" 
                : "bg-dark-700 text-light-300 border border-dark-600 hover:border-accent/50"
            }`}
          >
            <FaHeart />
          </button>
        </div>
      </div>

      <div className="text-center mt-5 space-y-2 relative z-10">
        <h3 className="text-base font-semibold text-light-100">{product.shortName}</h3>
        <div className="text-yellow-400 text-sm flex justify-center gap-0.5">{"★".repeat(product.rating || 4)}</div>
        <div className="text-base font-medium">
          <span className="line-through text-dark-500 mr-2">
            RS{product.price.toFixed(2)}
          </span>
          <span className="text-gradient font-bold text-lg">
            RS{(product.discountPrice || product.price).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

// --------- Main Component ---------
const NumberCounter = () => {
  const { user, setCartCount } = useContext(UserContext);
  const [products, setProducts] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const token = localStorage.getItem("token");
  const navigate = useNavigate();


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${backendURL}/api/products`);
        setProducts(res.data.slice(0, 6)); // show only 6 products
      } catch (err) {
        console.error("Failed to fetch products:", err.message);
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
  }, [user]);

  const fetchCartCount = async () => {
    try {
      const res = await axios.get(`${backendURL}/api/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const userCart = res.data.filter((item) => !item.addressOne); // only unconfirmed
      setCartCount(userCart.length);
    } catch (err) {
      console.error("Failed to fetch cart count", err);
    }
  };

  const toggleBookmark = async (productId) => {
    if (!user) {
      toast.error("Please login to bookmark products");
       setTimeout(() => {
      navigate("/login");
    }, 1000);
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

  const handleAddToCart = async (product) => {
    if (!user) {
      toast.error("Please login to buy");
       setTimeout(() => {
      navigate("/login");
    }, 1000);
      return;
    }

    const defaultCombo =
      product.imageCombinations.find(
        (combo) => combo.dialColor === "black" && combo.bandColor === "black"
      ) || product.imageCombinations[0];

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
      fetchCartCount(); // 🔄 update cart count
    } catch (err) {
      console.error("Booking failed:", err);
      toast.error("Failed to add to cart");
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-10 mt-3 bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.05),transparent_50%)]"></div>
      <div className="text-center max-w-xl mx-auto mb-12 relative z-10">
        <h2 className="text-4xl font-bold mb-3 text-gradient">Our Latest Products</h2>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              isBookmarked={bookmarkedIds.has(product._id)}
              onToggleBookmark={toggleBookmark}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NumberCounter;
