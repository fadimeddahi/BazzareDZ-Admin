import React, { useState, useEffect } from "react";
import { axiosInstance } from "../api/axios";

const ProductBulkCreate = () => {
  const [products, setProducts] = useState([
    { name: "", description: "", price: "", category_id: "", image: null }
  ]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axiosInstance.get("/categories/all");
        setCategories(res.data || []);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  const handleProductChange = (index, field, value) => {
    const updated = [...products];
    updated[index][field] = value;
    setProducts(updated);
  };

  const handleImageChange = (index, file) => {
    const updated = [...products];
    updated[index].image = file;
    setProducts(updated);
  };

  const addProductRow = () => {
    setProducts([
      ...products,
      { name: "", description: "", price: "", category_id: "", image: null }
    ]);
  };

  const removeProductRow = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: one image per product
    if (products.some((p) => !p.image)) {
      alert("Each product must have an image.");
      return;
    }

    // Additional validation
    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      if (!product.name.trim()) {
        alert(`Product ${i + 1}: Name is required`);
        return;
      }
      if (!product.description.trim()) {
        alert(`Product ${i + 1}: Description is required`);
        return;
      }
      if (!product.price || parseFloat(product.price) <= 0) {
        alert(`Product ${i + 1}: Valid price is required`);
        return;
      }
      if (!product.category_id) {
        alert(`Product ${i + 1}: Category selection is required`);
        return;
      }
    }

    setLoading(true);
    const formData = new FormData();

    // Build products payload without image property
    const productsPayload = products.map(({ image, ...rest }) => ({
      ...rest,
      price: parseFloat(rest.price),
      category_id: parseInt(rest.category_id)
    }));

    console.log("Products payload:", productsPayload);
    formData.append("products", JSON.stringify(productsPayload));

    // Append images (same key for all)
    products.forEach((p, index) => {
      console.log(`Appending image for product ${index}:`, p.image);
      formData.append("images", p.image);
    });

    // Debug FormData
    console.log("FormData entries:");
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    try {
      const res = await axiosInstance.post("/products/bulk", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      console.log("Products created:", res.data);
      alert("Products created successfully!");
      setProducts([
        { name: "", description: "", price: "", category_id: "", image: null }
      ]);
    } catch (err) {
      console.error("Error creating products:", err);
      
      // Enhanced error handling
      let errorMessage = "Error creating products";
      
      if (err.response) {
        console.error("Error response data:", err.response.data);
        console.error("Error response status:", err.response.status);
        console.error("Error response headers:", err.response.headers);
        
        if (err.response.data && err.response.data.error) {
          errorMessage = err.response.data.error;
        } else if (err.response.data && err.response.data.message) {
          errorMessage = err.response.data.message;
        } else if (err.response.data && typeof err.response.data === 'string') {
          errorMessage = err.response.data;
        } else {
          errorMessage = `Server error: ${err.response.status}`;
        }
      } else if (err.request) {
        console.error("No response received:", err.request);
        errorMessage = "Cannot reach server";
      } else {
        errorMessage = err.message;
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        إنشاء منتجات متعددة
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {products.map((product, index) => (
          <div
            key={index}
            className="border p-4 rounded-md space-y-4 bg-gray-50 relative"
          >
            {products.length > 1 && (
              <button
                type="button"
                onClick={() => removeProductRow(index)}
                className="absolute top-2 right-2 text-red-500 font-bold"
              >
                ✕
              </button>
            )}

            <div>
              <label className="block mb-1">اسم المنتج</label>
              <input
                type="text"
                value={product.name}
                onChange={(e) =>
                  handleProductChange(index, "name", e.target.value)
                }
                required
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            <div>
              <label className="block mb-1">الوصف</label>
              <textarea
                value={product.description}
                onChange={(e) =>
                  handleProductChange(index, "description", e.target.value)
                }
                required
                className="w-full border px-3 py-2 rounded resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block mb-1">السعر</label>
                <input
                  type="number"
                  value={product.price}
                  onChange={(e) =>
                    handleProductChange(index, "price", e.target.value)
                  }
                  required
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div>
                <label className="block mb-1">الفئة</label>
                <select
                  value={product.category_id}
                  onChange={(e) =>
                    handleProductChange(index, "category_id", e.target.value)
                  }
                  required
                  className="w-full border px-3 py-2 rounded"
                >
                  <option value="">اختر الفئة</option>
                  {Array.isArray(categories) && categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1">الصورة</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(index, e.target.files[0])}
                  required
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addProductRow}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          + إضافة منتج
        </button>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition"
        >
          {loading ? "جاري الإرسال..." : "إرسال المنتجات"}
        </button>
      </form>
    </div>
  );
};

export default ProductBulkCreate;
