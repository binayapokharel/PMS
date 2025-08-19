import React, { useState } from "react";
import Navbar from "../../Components/Navbar/Navbar.jsx";
import "./AddProduct.css";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      console.log("Product Data:", formData);
      alert("Product added successfully!");

      // Reset form
      setFormData({
        productName: "",
        description: "",
        image: null,
      });
      setImagePreview(null);
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <>
      <Navbar />
      <div className="add-product-container">
        <div className="form-header">
          <h1 className="form-title">Add New Product</h1>
          <p className="form-subtitle">Create a new audio product listing</p>
        </div>

        <div className="product-form">
          <div className="form-content">
            {/* Left Side - Form Fields */}
            <div className="form-fields">
              {/* Product Name */}
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="e.g., Premium Wireless Headphones"
                  required
                />
              </div>

              {/* Product Description */}
              <div className="form-group">
                <label className="form-label">Product Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="form-textarea"
                  placeholder="High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality. Perfect for music lovers and professionals who demand excellence."
                  rows="8"
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="form-actions">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="submit-btn"
                  disabled={
                    isSubmitting ||
                    !formData.productName ||
                    !formData.description ||
                    !imagePreview
                  }
                >
                  {isSubmitting ? (
                    <>
                      <span className="loading-spinner"></span>
                      Adding Product...
                    </>
                  ) : (
                    "Add Product"
                  )}
                </button>
              </div>
            </div>

            {/* Right Side - Image Upload & Preview */}
            <div className="image-section">
              {/* Image Upload */}
              <div className="form-group">
                <label className="form-label">Product Image *</label>

                <div className="image-upload-container">
                  {imagePreview ? (
                    <div className="image-preview">
                      <img
                        src={imagePreview}
                        alt="Product Preview"
                        className="preview-image"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview(null);
                          setFormData((prev) => ({ ...prev, image: null }));
                        }}
                        className="remove-image-btn"
                        title="Remove image"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <div
                      className="upload-area"
                      onClick={() =>
                        document.getElementById("imageInput").click()
                      }
                    >
                      <div className="upload-content">
                        <div className="upload-icon">
                          <svg
                            width="64"
                            height="64"
                            fill="#9ca3af"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z" />
                          </svg>
                        </div>
                        <div className="upload-text">
                          <h3>Upload Product Image</h3>
                          <p>Click here to select an image</p>
                          <small>PNG, JPG up to 5MB</small>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <input
                  type="file"
                  id="imageInput"
                  name="image"
                  onChange={handleImageChange}
                  className="file-input"
                  accept="image/*"
                  style={{ display: "none" }}
                />
              </div>

              {/* Live Preview Card
              {(formData.productName ||
                formData.description ||
                imagePreview) && (
                <div className="preview-section">
                  <h3 className="preview-title">Live Preview</h3>
                  <div className="preview-product-card">
                    <div className="preview-card-image">
                      {imagePreview ? (
                        <img
                          src={imagePreview}
                          alt={formData.productName || "Product"}
                        />
                      ) : (
                        <div className="placeholder-image">
                          <svg
                            width="48"
                            height="48"
                            fill="#d1d5db"
                            viewBox="0 0 24 24"
                          >
                            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="preview-card-content">
                      <h4 className="preview-product-name">
                        {formData.productName || "Product Name"}
                      </h4>
                      <p className="preview-product-description">
                        {formData.description ||
                          "Product description will appear here..."}
                      </p>
                      <button className="preview-btn">View Details</button>
                    </div>
                  </div>
                </div>
              )} */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddProduct;
