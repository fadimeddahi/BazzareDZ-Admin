import React, { useState } from "react";

function ProductCreate() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category_id: "",
    image_url: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: call create product API here
    console.log(formData);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">إنشاء منتج جديد</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block mb-2 font-medium text-gray-700">
            اسم المنتج
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="مثال: آيفون 15"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block mb-2 font-medium text-gray-700">
            الوصف
          </label>
          <textarea
            name="description"
            id="description"
            rows="4"
            placeholder="وصف المنتج..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 rtl-grid">
          <div>
            <label htmlFor="price" className="block mb-2 font-medium text-gray-700">
              السعر (دولار)
            </label>
            <input
              type="number"
              name="price"
              id="price"
              step="0.01"
              min="0"
              placeholder="999.99"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="category_id" className="block mb-2 font-medium text-gray-700">
              رقم الفئة
            </label>
            <input
              type="number"
              name="category_id"
              id="category_id"
              placeholder="1"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.category_id}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="image_url" className="block mb-2 font-medium text-gray-700">
              رابط الصورة
            </label>
            <input
              type="url"
              name="image_url"
              id="image_url"
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.image_url}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition"
        >
          إنشاء المنتج
        </button>
      </form>
    </div>
  );
}

export default ProductCreate;
