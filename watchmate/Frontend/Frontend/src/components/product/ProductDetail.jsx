import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast, Toaster } from "react-hot-toast";
import { UserContext } from "../../context/UserContext";

const backendURL = "http://localhost:3000";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [bandColor, setBandColor] = useState("");
  const [dialColor, setDialColor] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [thumbnailCombos, setThumbnailCombos] = useState([]);
  const [user, setUser] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const { cartCount, setCartCount, fetchCartCount } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = JSON.parse(atob(token.split(".")[1]));
      setUser(decoded);
    }
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`${backendURL}/api/products/${id}`);
      const prod = res.data;
      setProduct(prod);

      if (prod.imageCombinations.length > 0) {
        // First try to find black/black combo
        const blackCombo = prod.imageCombinations.find(
          (combo) =>
            combo.dialColor.toLowerCase() === "black" &&
            combo.bandColor.toLowerCase() === "black"
        );

        const defaultCombo = blackCombo || prod.imageCombinations[0];

        setDialColor(defaultCombo.dialColor);
        setBandColor(defaultCombo.bandColor);
        setSelectedImage(
          defaultCombo.imageUrl.startsWith("/")
            ? `${backendURL}${defaultCombo.imageUrl}`
            : defaultCombo.imageUrl
        );

        const shuffled = [...prod.imageCombinations].sort(() => 0.5 - Math.random());
        setThumbnailCombos(shuffled.slice(0, 3));
      }

      if (user) {
        const existing = prod.reviews.find((r) => r.user === user.id);
        if (existing) {
          setRating(existing.rating);
          setComment(existing.comment);
          setEditing(true);
        }
      }
    } catch (err) {
      console.error("Failed to fetch product", err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product && dialColor && bandColor) {
      const match = product.imageCombinations.find(
        (combo) =>
          combo.dialColor === dialColor && combo.bandColor === bandColor
      );
      if (match) {
        setSelectedImage(
          match.imageUrl.startsWith("/")
            ? `${backendURL}${match.imageUrl}`
            : match.imageUrl
        );
      }
    }
  }, [dialColor, bandColor, product]);

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to buy");
      setTimeout(() => {
        navigate("/login");
      }, 1000);
      return;
    }

    if (quantity > 5) {
      toast.error("Only 5 in stock");
      return;
    }

    const selectedCombo = product.imageCombinations.find(
      (combo) => combo.dialColor === dialColor && combo.bandColor === bandColor
    );

    try {
      await axios.post(
        `${backendURL}/api/bookings`,
        {
          productId: product._id,
          quantity,
          productImage: selectedCombo?.imageUrl || "",
          productShortName: product.shortName,
          price: product.discountPrice || product.price,
          dialColor,
          bandColor,
          addressOne: null,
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
      console.error("Add to cart error:", err);
      toast.error("Failed to add to cart");
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    if (rating < 1 || rating > 5) {
      toast.error("Rating must be between 1 and 5 stars");
      return;
    }

    if (!comment.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to review");
      setTimeout(() => {
        navigate("/login");
      }, 1000);
      return;
    }

    try {
      if (editing) {
        await axios.put(
          `${backendURL}/api/products/${id}/reviews`,
          { rating, comment },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Review updated");
      } else {
        await axios.post(
          `${backendURL}/api/products/${id}/reviews`,
          { rating, comment },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Review added");
      }
      setComment("");
      setRating(5);
      setEditing(false);
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.error || "Review error");
    }
  };

  const handleDeleteReview = async (reviewId) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(
        `${backendURL}/api/products/${id}/reviews/${reviewId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Review deleted");
      setRating(5);
      setComment("");
      setEditing(false);
      fetchProduct();
    } catch (err) {
      toast.error("Failed to delete review");
    }
  };

  if (!product) return (
    <div className="text-center py-20 bg-white min-h-screen flex items-center justify-center">
      <div>
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-dark-600 border-t-primary mx-auto"></div>
        <p className="mt-6 text-light-300">Loading...</p>
      </div>
    </div>
  );

  const uniqueDialColors = [...new Set(product.imageCombinations.map((c) => c.dialColor))];
  const uniqueBandColors = [...new Set(product.imageCombinations.map((c) => c.bandColor))];

  return (
    <div className="min-h-screen px-4 md:px-20 py-12 bg-white">
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#f8f9fa',
            border: '1px solid #3a3a3a',
          },
        }}
      />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Image Section */}
          <div className="flex flex-col items-center">
            {/* Breadcrumb */}
            <nav className="w-full max-w-[360px] mb-4 text-sm text-light-300 flex flex-wrap gap-2">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <Link to="/product" className="hover:text-primary transition-colors">Products</Link>
              <span>/</span>
              <span className="font-semibold truncate max-w-[220px] text-light-100" title={product.fullName}>
                {product.fullName}
              </span>
            </nav>

            <div className="w-full max-w-[360px] h-[360px] bg-dark-700 rounded-lg flex items-center justify-center mb-6 border border-dark-600">
              <img src={selectedImage} alt="Selected Watch" className="w-full h-full object-contain p-4" />
            </div>
            <div className="flex gap-4">
              {thumbnailCombos.map((combo, index) => {
                const thumbSrc = combo.imageUrl.startsWith("/") ? `${backendURL}${combo.imageUrl}` : combo.imageUrl;
                return (
                  <div
                    key={index}
                    className={`w-20 h-20 rounded-xl border-2 cursor-pointer flex items-center justify-center transition-all duration-200 hover:scale-110 ${
                      combo.dialColor === dialColor && combo.bandColor === bandColor
                        ? "border-primary shadow-lg shadow-primary/50"
                        : "border-dark-600 hover:border-primary/50"
                    }`}
                    onClick={() => {
                      setDialColor(combo.dialColor);
                      setBandColor(combo.bandColor);
                    }}
                  >
                    <img src={thumbSrc} alt="Thumbnail" className="w-full h-full object-contain rounded-lg" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <p className="text-secondary text-sm font-medium">Brand: Omega</p>
            <h2 className="text-4xl md:text-5xl font-bold text-light-100">{product.fullName}</h2>
            <div className="flex items-center gap-5">
              <span className="line-through text-dark-500 text-xl">Rs {product.price}</span>
              <span className="text-3xl font-bold text-gradient">Rs {product.discountPrice || product.price}</span>
              <span className="text-gold text-xl">★ {product.rating || 5}</span>
            </div>

            <div>
              <h4 className="font-semibold text-xl mb-3 text-light-100">Description:</h4>
              <p className="text-light-300 text-base leading-relaxed">{product.description}</p>
            </div>

            {/* Quantity Selector */}
            <div className="mt-6">
              <h4 className="font-semibold text-lg mb-3 text-light-100">Quantity</h4>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                  className="w-10 h-10 flex items-center justify-center text-xl border border-dark-600 bg-dark-800 rounded-lg hover:bg-dark-700 hover:border-primary/50 text-light-200 transition-all duration-200"
                >-</button>
                <span className="text-xl font-medium text-light-100 w-8 text-center">{quantity}</span>
                <button
                  onClick={() => {
                    if (quantity < 5) setQuantity(quantity + 1);
                    else toast.error("Only 5 in stock");
                  }}
                  className="w-10 h-10 flex items-center justify-center text-xl border border-dark-600 bg-dark-800 rounded-lg hover:bg-dark-700 hover:border-primary/50 text-light-200 transition-all duration-200"
                >+</button>
              </div>
            </div>

            {/* Band & Dial Colors */}
            <div className="mt-6">
              <h4 className="font-semibold text-lg mb-3 text-light-100">Band Color: <span className="text-primary">{bandColor}</span></h4>
              <div className="flex gap-3">
                {uniqueBandColors.map((color) => (
                  <button
                    key={color}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                      bandColor === color ? "border-primary shadow-lg shadow-primary/50" : "border-dark-600 hover:border-primary/50"
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => setBandColor(color)}
                  ></button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold text-lg mb-3 text-light-100">Dial Color: <span className="text-primary">{dialColor}</span></h4>
              <div className="flex gap-3">
                {uniqueDialColors.map((color) => (
                  <button
                    key={color}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                      dialColor === color ? "border-primary shadow-lg shadow-primary/50" : "border-dark-600 hover:border-primary/50"
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => setDialColor(color)}
                  ></button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="mt-8 primary-btn w-full md:w-auto px-10"
            >
              Buy Now
            </button>
          </div>
        </div>

        {/* Review Form */}
        <div className="mt-16 max-w-2xl bg-dark-700 rounded-lg p-8 border border-dark-600">
          <h3 className="text-2xl font-semibold mb-6 text-gradient">Leave a Review</h3>
          <form onSubmit={handleReviewSubmit} className="space-y-5">
            <div>
              <label className="block mb-3 text-sm font-medium text-light-200">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="text-3xl focus:outline-none transition-transform hover:scale-110"
                  >
                    <span className={star <= rating ? "text-gold" : "text-dark-500"}>★</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-light-200">Comment</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                className="input-modern w-full"
              />
            </div>
            <button
              type="submit"
              className="primary-btn"
            >
              {editing ? "Update Review" : "Submit Review"}
            </button>
          </form>
        </div>

        {/* Reviews */}
        <div className="mt-12 max-w-3xl">
          <h3 className="text-2xl font-semibold mb-6 text-gradient">Customer Reviews</h3>
          {product.reviews.length === 0 && <p className="text-light-300">No reviews yet.</p>}
          <div className="space-y-4">
            {product.reviews.map((r) => (
              <div key={r._id} className="bg-dark-700 border border-dark-600 p-6 rounded-lg">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-base text-light-100">{r.username}</span>
                  <span className="text-gold text-base">★ {r.rating}</span>
                </div>
                <p className="text-light-300 text-base leading-relaxed">{r.comment}</p>
                {(user?.id === r.user || user?.role === "admin") && (
                  <button
                    onClick={() => handleDeleteReview(r._id)}
                    className="text-sm text-accent mt-3 hover:text-accent/80 transition-colors"
                  >
                    Delete Review
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
