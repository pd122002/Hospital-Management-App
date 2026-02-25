"use client";

import { useState } from "react";

export default function AddProductPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState([null, null, null, null]);
  const [previewUrls, setPreviewUrls] = useState([null, null, null, null]);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState({ type: "", message: "" });

  // Handle image selection for each slot
  const handleImageChange = (index, file) => {
    const newImages = [...images];
    newImages[index] = file;
    setImages(newImages);

    const newPreviews = [...previewUrls];
    newPreviews[index] = file ? URL.createObjectURL(file) : null;
    setPreviewUrls(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate image1
    if (!images[0]) {
      setModal({ type: "error", message: "Image 1 is required" });
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);

      images.forEach((img, i) => {
        if (img) formData.append(`image${i + 1}`, img);
      });

      const res = await fetch("/api/product", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        setModal({ type: "success", message: "Product uploaded successfully!" });
        setName("");
        setDescription("");
        setPrice("");
        setImages([null, null, null, null]);
        setPreviewUrls([null, null, null, null]);
      } else {
        throw new Error(data.error || "Upload failed");
      }
    } catch (err) {
      setModal({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-3xl">
        <h1 className="text-2xl font-bold text-purple-700 mb-6">Add Product</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="Product name"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Description
            </label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              rows="3"
              placeholder="Enter product description"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Price</label>
            <input
              type="number"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="Enter price"
            />
          </div>

          {/* Image Uploads */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Upload Images (Image 1 required)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {images.map((_, i) => (
                <div
                  key={i}
                  className="border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center relative"
                >
                  {previewUrls[i] ? (
                    <>
                      <img
                        src={previewUrls[i]}
                        alt={`Preview ${i + 1}`}
                        className="w-full h-24 object-cover rounded mb-2"
                      />
                      <button
                        type="button"
                        onClick={() => handleImageChange(i, null)}
                        className="text-sm text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </>
                  ) : (
                    <>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageChange(i, e.target.files[0] || null)
                        }
                        className="hidden"
                        id={`image${i}`}
                        required={i === 0}
                      />
                      <label
                        htmlFor={`image${i}`}
                        className="cursor-pointer text-purple-600 text-sm"
                      >
                        Choose Image {i + 1}
                      </label>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Add Product"}
          </button>
        </form>
      </div>

      {/* Modal */}
      {modal.message && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center">
            <h2
              className={`text-lg font-bold mb-2 ${
                modal.type === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {modal.type === "success" ? "Success" : "Error"}
            </h2>
            <p className="text-gray-700 mb-4">{modal.message}</p>
            <button
              onClick={() => setModal({ type: "", message: "" })}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
