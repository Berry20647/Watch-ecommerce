const Product = require("../model/Product");
const User = require("../model/User");

exports.createProduct = async (req, res) => {
  try {
    const {
      shortName,
      fullName,
      price,
      discountPrice,
      description,
      type,
      inStock,
    } = req.body;

    // Handle dialColor and bandColor - they come as arrays from FormData
    let dialColors = req.body.dialColor;
    let bandColors = req.body.bandColor;
    
    // If they're strings (single values), convert to arrays
    if (typeof dialColors === "string") {
      dialColors = [dialColors];
    }
    if (typeof bandColors === "string") {
      bandColors = [bandColors];
    }

    const imageFiles = req.files && req.files.images ? req.files.images : null;

    // Validate required fields
    if (!shortName || !fullName || !price || !description || !type) {
      return res.status(400).json({ error: "Missing required fields: shortName, fullName, price, description, and type are required." });
    }

    if (!dialColors || !Array.isArray(dialColors) || dialColors.length === 0) {
      return res.status(400).json({ error: "At least one dial color is required." });
    }

    if (!bandColors || !Array.isArray(bandColors) || bandColors.length === 0) {
      return res.status(400).json({ error: "At least one band color is required." });
    }

    if (!imageFiles || (Array.isArray(imageFiles) && imageFiles.length === 0) || (!Array.isArray(imageFiles) && !imageFiles)) {
      return res.status(400).json({ error: "At least one image is required." });
    }

    // Normalize images to array
    const images = Array.isArray(imageFiles) ? imageFiles : [imageFiles];

    // Ensure counts match
    if (dialColors.length !== bandColors.length || dialColors.length !== images.length) {
      return res.status(400).json({ 
        error: `Mismatch in image combinations. Found ${dialColors.length} dial colors, ${bandColors.length} band colors, and ${images.length} images. They must all match.` 
      });
    }

    // Map combinations
    const imageCombinations = dialColors.map((dial, idx) => ({
      dialColor: dial.trim(),
      bandColor: bandColors[idx].trim(),
      imageUrl: `/uploads/${images[idx].filename}`,
    }));

    const product = new Product({
      shortName: shortName.trim(),
      fullName: fullName.trim(),
      price: parseFloat(price),
      discountPrice: discountPrice ? parseFloat(discountPrice) : undefined,
      description: description.trim(),
      type: type.trim(),
      inStock: inStock === "true" || inStock === true,
      imageCombinations,
    });

    await product.save();

    res.status(201).json({ message: "Product created successfully", product });
  } catch (error) {
    console.error("Create Product Error:", error);
    
    // Handle validation errors
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: `Validation error: ${errors.join(", ")}` });
    }
    
    res.status(500).json({ error: error.message || "Internal server error" });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const {
      shortName,
      fullName,
      price,
      discountPrice,
      description,
      type,
      inStock,
    } = req.body;

    // Handle dialColor and bandColor - they come as arrays from FormData
    let dialColors = req.body.dialColor;
    let bandColors = req.body.bandColor;
    
    // If they're strings (single values), convert to arrays
    if (typeof dialColors === "string") {
      dialColors = [dialColors];
    }
    if (typeof bandColors === "string") {
      bandColors = [bandColors];
    }

    const imageFiles = req.files && req.files.images ? req.files.images : null;

    // Build update object
    const updateData = {};
    
    if (shortName) updateData.shortName = shortName.trim();
    if (fullName) updateData.fullName = fullName.trim();
    if (price !== undefined) updateData.price = parseFloat(price);
    if (discountPrice !== undefined) {
      updateData.discountPrice = discountPrice ? parseFloat(discountPrice) : undefined;
    }
    if (description) updateData.description = description.trim();
    if (type) updateData.type = type.trim();
    if (inStock !== undefined) {
      updateData.inStock = inStock === "true" || inStock === true;
    }

    // Handle image combinations if provided
    // Only update imageCombinations if all three are provided (dialColors, bandColors, images)
    if (dialColors && bandColors && imageFiles) {
      // Validate arrays
      if (!Array.isArray(dialColors) || !Array.isArray(bandColors)) {
        return res.status(400).json({ error: "dialColor and bandColor must be arrays." });
      }

      const images = Array.isArray(imageFiles) ? imageFiles : [imageFiles];

      // Ensure counts match
      if (dialColors.length !== bandColors.length || dialColors.length !== images.length) {
        return res.status(400).json({ 
          error: `Mismatch in image combinations. Found ${dialColors.length} dial colors, ${bandColors.length} band colors, and ${images.length} images. They must all match.` 
        });
      }

      // Map combinations
      updateData.imageCombinations = dialColors.map((dial, idx) => ({
        dialColor: dial.trim(),
        bandColor: bandColors[idx].trim(),
        imageUrl: `/uploads/${images[idx].filename}`,
      }));
    }
    // If only dialColors or bandColors are provided without images, that's an error
    else if ((dialColors || bandColors) && !imageFiles) {
      return res.status(400).json({ error: "Cannot update colors without providing corresponding images." });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id, 
      updateData, 
      { new: true, runValidators: true }
    );

    if (!updatedProduct) return res.status(404).json({ error: "Product not found" });

    res.json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error) {
    console.error("Update Product Error:", error);
    
    // Handle validation errors
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: `Validation error: ${errors.join(", ")}` });
    }
    
    res.status(500).json({ error: error.message || "Internal server error" });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ error: "Product not found" });

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Calculate average rating helper
const calculateAverageRating = (reviews) => {
  if (!reviews.length) return 5;
  const total = reviews.reduce((acc, r) => acc + r.rating, 0);
  return parseFloat((total / reviews.length).toFixed(1));
};

// Add review
exports.addReview = async (req, res) => {
  try {
    if (!req.user || !req.user.id) return res.status(401).json({ error: "Not authenticated" });

    const { rating, comment } = req.body;
    const userId = req.user.id;

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const existingReview = product.reviews.find(r => r.user.toString() === userId);
    if (existingReview) return res.status(400).json({ error: "You already reviewed this product" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const newReview = {
      user: userId,
      username: user.username,
      rating: Number(rating),
      comment,
    };

    product.reviews.push(newReview);
    product.rating = calculateAverageRating(product.reviews);

    await product.save();

    res.json({
      message: "Review added",
      reviews: product.reviews,
      rating: product.rating,
    });
  } catch (error) {
    console.error("Add Review Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Update review
exports.updateReview = async (req, res) => {
  try {
    if (!req.user || !req.user.id) return res.status(401).json({ error: "Not authenticated" });

    const { rating, comment } = req.body;
    const userId = req.user.id;

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const review = product.reviews.find(r => r.user.toString() === userId);
    if (!review) return res.status(404).json({ error: "Review not found" });

    if (rating !== undefined) review.rating = Number(rating);
    if (comment !== undefined) review.comment = comment;

    product.rating = calculateAverageRating(product.reviews);
    await product.save();

    res.json({
      message: "Review updated",
      reviews: product.reviews,
      rating: product.rating,
    });
  } catch (error) {
    console.error("Update Review Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Delete review
exports.deleteReview = async (req, res) => {
  try {
    if (!req.user || !req.user.id) return res.status(401).json({ error: "Not authenticated" });

    const { id: productId, reviewId } = req.params;
    const userId = req.user.id;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const review = product.reviews.id(reviewId);
    if (!review) return res.status(404).json({ error: "Review not found" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const isAdmin = user.role === "admin";
    const isOwner = review.user.toString() === userId;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ error: "Not authorized to delete this review" });
    }

    // Instead of review.remove(), do this:
    product.reviews.pull(reviewId);

    product.rating = calculateAverageRating(product.reviews);
    await product.save();

    res.json({
      message: "Review deleted",
      reviews: product.reviews,
      rating: product.rating,
    });
  } catch (error) {
    console.error("Delete Review Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
