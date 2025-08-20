import React, { useState } from "react";
import { axiosInstance } from "../api/axios";

function CategoryCreate() {
  const [formData, setFormData] = useState({
    name: "",
    description: ""
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedImage = e.target.files[0];
      setImage(selectedImage);
      
      // Create image preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(selectedImage);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    if (!image) {
      setError("يرجى اختيار صورة للفئة");
      setLoading(false);
      return;
    }

    try {
      // Create FormData object
      const categoryData = new FormData();
      
      // Add category JSON string
      const categoryJSON = {
        Name: formData.name,
        Description: formData.description
      };
      
      categoryData.append("category", JSON.stringify(categoryJSON));
      
      // Add image file
      categoryData.append("image", image);
      
      // Log the form data for debugging
      console.log("Sending form data:");
      for (let [key, value] of categoryData.entries()) {
        console.log(`${key}: ${value instanceof File ? value.name : value}`);
      }

      const response = await axiosInstance.post("/categories/create", categoryData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      
      console.log("Category created:", response.data);
      setSuccess("تم إنشاء الفئة بنجاح!");
      
      // Reset form after success
      setFormData({ name: "", description: "" });
      setImage(null);
      setImagePreview(null);
      
    } catch (err) {
      console.error("Error creating category:", err);
      
      let errorMessage = "حدث خطأ أثناء إنشاء الفئة";
      if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.response?.data) {
        errorMessage = typeof err.response.data === 'string' 
          ? err.response.data 
          : JSON.stringify(err.response.data);
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">إنشاء فئة جديدة</h2>
      
      {success && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          {success}
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block mb-2 font-medium text-gray-700">
            اسم الفئة
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="مثال: إلكترونيات"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block mb-2 font-medium text-gray-700">
            وصف الفئة
          </label>
          <textarea
            name="description"
            id="description"
            rows="3"
            placeholder="وصف الفئة..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="image" className="block mb-2 font-medium text-gray-700">
            صورة الفئة
          </label>
          <input
            type="file"
            name="image"
            id="image"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        {imagePreview && (
          <div className="mt-4">
            <p className="mb-2 font-medium text-gray-700">معاينة الصورة:</p>
            <img 
              src={imagePreview} 
              alt="Category preview" 
              className="h-40 object-contain border border-gray-300 rounded-md"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "جاري الإنشاء..." : "إنشاء الفئة"}
        </button>
      </form>
    </div>
  );
}

export default CategoryCreate;
