import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const [updateProductId, setUpdateProductId] = useState(null);

  const [productData, setProductData] = useState({
    shortName: "",
    fullName: "",
    price: "",
    discountPrice: "",
    description: "",
    type: "digital",
    inStock: true,
  });

  const [imageInputs, setImageInputs] = useState([
    { dialColor: "", bandColor: "", image: null },
  ]);

  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleImageInputChange = (index, field, value) => {
    const updated = [...imageInputs];
    updated[index][field] = value;
    setImageInputs(updated);
  };

  const resetForm = () => {
    setProductData({
      shortName: "",
      fullName: "",
      price: "",
      discountPrice: "",
      description: "",
      type: "digital",
      inStock: true,
    });
    setImageInputs([{ dialColor: "", bandColor: "", image: null }]);
    setUpdateProductId(null);
    setIsUpdateMode(false);
  };

  const handleSubmit = async () => {
    try {
      // Validate required fields
      if (!productData.shortName || !productData.fullName || !productData.price || !productData.description) {
        alert("Please fill in all required fields (Short Name, Full Name, Price, Description)");
        return;
      }

      // Validate image inputs
      // For updates, allow updating without images (will keep existing images)
      // For creates, require at least one image combination
      if (!isUpdateMode) {
        const validInputs = imageInputs.filter(input => input.dialColor && input.bandColor && input.image);
        if (validInputs.length === 0) {
          alert("Please add at least one image combination with dial color, band color, and image");
          return;
        }
      } else {
        // For updates, if any image input is partially filled, require all fields
        const hasPartialInput = imageInputs.some(input => 
          (input.dialColor || input.bandColor || input.image) && 
          !(input.dialColor && input.bandColor && input.image)
        );
        if (hasPartialInput) {
          alert("Please complete all fields for each image combination (dial color, band color, and image)");
          return;
        }
      }

      // Filter valid inputs (only those with all fields filled)
      const validInputs = imageInputs.filter(input => input.dialColor && input.bandColor && input.image);

      // For create mode, ensure we have at least one valid input
      if (!isUpdateMode && validInputs.length === 0) {
        alert("Please add at least one image combination with dial color, band color, and image");
        return;
      }

      if (!token) {
        alert("You must be logged in to create products");
        return;
      }

      const formData = new FormData();

      Object.entries(productData).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // Only append image data if we have valid inputs
      if (validInputs.length > 0) {
        validInputs.forEach((input) => {
          formData.append("dialColor", input.dialColor);
          formData.append("bandColor", input.bandColor);
          if (input.image) formData.append("images", input.image);
        });
      }

      if (isUpdateMode && updateProductId) {
        await axios.put(
          `http://localhost:3000/api/products/${updateProductId}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        alert("Product updated successfully!");
      } else {
        const res = await axios.post(
          "http://localhost:3000/api/products",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        alert("Product created successfully!");
        setProducts((prev) => [...prev, res.data.product]);
      }

      fetchProducts();
      setModalOpen(false);
      resetForm();
    } catch (err) {
      let errorMessage = err.response?.data?.error || err.message || "Error submitting product";
      
      // Handle specific error cases
      if (err.response?.status === 401) {
        errorMessage = "Authentication failed. Please log in again.";
        localStorage.removeItem("token");
        setToken(null);
        window.location.href = "/login";
        return;
      }
      
      if (err.response?.status === 403) {
        errorMessage = "Access forbidden. You must be logged in as an admin user to create products.";
        console.error("403 Error Details:", err.response?.data);
      }
      
      if (err.response?.status === 400) {
        errorMessage = err.response?.data?.error || "Invalid data. Please check all fields.";
      }
      
      alert(errorMessage);
      console.error("Product submission error:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((p) => p._id !== id));
      alert("Product deleted successfully");
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  const handleUpdate = (product) => {
    setProductData({
      shortName: product.shortName || "",
      fullName: product.fullName || "",
      price: product.price || "",
      discountPrice: product.discountPrice || "",
      description: product.description || "",
      type: product.type || "digital",
      inStock: product.inStock ?? true,
    });

    const combos =
      product.imageCombinations?.map((combo) => ({
        dialColor: combo.dialColor || "",
        bandColor: combo.bandColor || "",
        image: null,
      })) || [{ dialColor: "", bandColor: "", image: null }];

    setImageInputs(combos);
    setIsUpdateMode(true);
    setUpdateProductId(product._id);
    setModalOpen(true);
  };

  return (
    <div className="p-6 text-light-100">
      <h1 className="text-xl font-semibold mb-4 text-gradient">
        Product Management
      </h1>

      <button
        className="bg-gold hover:bg-gold-dark text-dark-900 px-4 py-2 rounded mb-4 font-semibold"
        onClick={() => {
          resetForm();
          setModalOpen(true);
        }}
      >
        Add Product
      </button>

      {/* Products Table */}
      <div className="overflow-x-auto glass rounded-lg border border-dark-600/50">
        <table className="w-full border border-dark-600 text-sm text-light-200">
          <thead>
            <tr className="bg-dark-800/50 text-left text-light-100">
              <th className="border border-dark-600 p-2">Short Name</th>
              <th className="border border-dark-600 p-2">Price</th>
              <th className="border border-dark-600 p-2">Discount</th>
              <th className="border border-dark-600 p-2">Stock</th>
              <th className="border border-dark-600 p-2">Rating</th>
              <th className="border border-dark-600 p-2">Combinations</th>
              <th className="border border-dark-600 p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr
                key={p._id}
                className="text-center border-t border-dark-600 hover:bg-dark-800/30"
              >
                <td className="border border-dark-600 p-2">{p.shortName}</td>
                <td className="border border-dark-600 p-2 text-gold">Rs {p.price}</td>
                <td className="border border-dark-600 p-2">
                  {p.discountPrice ? `Rs ${p.discountPrice}` : "N/A"}
                </td>
                <td className="border border-dark-600 p-2">
                  <span
                    className={
                      p.inStock
                        ? "text-gold font-semibold"
                        : "text-accent font-semibold"
                    }
                  >
                    {p.inStock ? "Yes" : "No"}
                  </span>
                </td>
                <td className="border border-dark-600 p-2">{p.rating || 0}</td>
                <td className="border border-dark-600 p-2">
                  {p.imageCombinations?.length || 0}
                </td>
                <td className="border border-dark-600 p-2 space-x-2">
                  <button
                    onClick={() => handleUpdate(p)}
                    className="bg-gold hover:bg-gold-dark px-3 py-1 rounded text-dark-900 font-medium"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="border border-accent text-accent hover:bg-accent/10 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="glass p-6 rounded-2xl w-[500px] max-h-[80vh] overflow-y-auto text-light-100 border border-dark-600/50">
            <h2 className="text-lg font-semibold mb-4 text-gradient">
              {isUpdateMode ? "Update Product" : "Add Product"}
            </h2>

            {["shortName", "fullName", "price", "discountPrice", "description"].map(
              (field) => (
                <input
                  key={field}
                  type={field.includes("price") ? "number" : "text"}
                  placeholder={field}
                  value={productData[field]}
                  onChange={(e) =>
                    setProductData({
                      ...productData,
                      [field]: e.target.value,
                    })
                  }
                  className="input-modern w-full mb-2"
                />
              )
            )}

            <select
              className="input-modern w-full mb-2"
              value={productData.type}
              onChange={(e) =>
                setProductData({ ...productData, type: e.target.value })
              }
            >
              <option value="digital">Digital</option>
              <option value="analog">Analog</option>
            </select>

            <select
              className="input-modern w-full mb-4"
              value={productData.inStock}
              onChange={(e) =>
                setProductData({
                  ...productData,
                  inStock: e.target.value === "true",
                })
              }
            >
              <option value="true">In Stock</option>
              <option value="false">Out of Stock</option>
            </select>

            <label className="block mb-2 font-medium text-light-200">
              Combinations:
            </label>

            {imageInputs.map((input, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Dial Color"
                  value={input.dialColor}
                  onChange={(e) =>
                    handleImageInputChange(
                      index,
                      "dialColor",
                      e.target.value
                    )
                  }
                  className="input-modern w-1/3"
                />
                <input
                  type="text"
                  placeholder="Band Color"
                  value={input.bandColor}
                  onChange={(e) =>
                    handleImageInputChange(
                      index,
                      "bandColor",
                      e.target.value
                    )
                  }
                  className="input-modern w-1/3"
                />
                <input
                  type="file"
                  onChange={(e) =>
                    handleImageInputChange(
                      index,
                      "image",
                      e.target.files[0]
                    )
                  }
                  className="w-1/3 text-light-200"
                />
              </div>
            ))}

            <button
              onClick={() =>
                setImageInputs([
                  ...imageInputs,
                  { dialColor: "", bandColor: "", image: null },
                ])
              }
              className="text-gold hover:text-gold-light underline mb-4"
            >
              + Add another combination
            </button>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setModalOpen(false);
                  resetForm();
                }}
                className="px-4 py-2 border border-dark-600 rounded-lg text-light-200 hover:bg-dark-700"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="bg-gold hover:bg-gold-dark text-dark-900 px-4 py-2 rounded-lg font-semibold"
              >
                {isUpdateMode ? "Update" : "Upload"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
