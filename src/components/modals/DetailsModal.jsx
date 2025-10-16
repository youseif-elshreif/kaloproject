// DetailsModal Component
// View filter details with image slider and attributes grid

import { useState, useEffect } from "react";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function DetailsModal({ item, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const hasImages = item.images && item.images.length > 0;

  // ESC key handler
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Navigate images
  const nextImage = () => {
    if (hasImages) {
      setCurrentImageIndex((prev) => (prev + 1) % item.images.length);
    }
  };

  const prevImage = () => {
    if (hasImages) {
      setCurrentImageIndex(
        (prev) => (prev - 1 + item.images.length) % item.images.length
      );
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content w-full max-w-4xl p-6"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="details-title"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 id="details-title" className="text-2xl font-bold text-gray-900">
              {item.name}
            </h2>
            <p className="text-gray-600 font-mono text-sm mt-1">{item.code}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
            aria-label="Close modal"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Images Section */}
        {hasImages && (
          <div className="mb-6">
            {/* Main Image */}
            <div
              className="relative bg-gray-100 rounded-lg overflow-hidden mb-3"
              style={{ height: "300px" }}
            >
              <img
                src={item.images[currentImageIndex]}
                alt={`${item.name} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-contain"
              />

              {/* Navigation Arrows */}
              {item.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition"
                    aria-label="Previous image"
                  >
                    <FiChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition"
                    aria-label="Next image"
                  >
                    <FiChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Image counter */}
              <div className="absolute bottom-2 right-2 bg-black bg-opacity-60 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {item.images.length}
              </div>
            </div>

            {/* Thumbnails */}
            {item.images.length > 1 && (
              <div className="thumbnail-grid">
                {item.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className={`thumbnail ${
                      index === currentImageIndex ? "active" : ""
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Info Grid */}
        <div className="space-y-4">
          {/* Type */}
          <div className="grid grid-cols-3 gap-4 pb-3 border-b">
            <div className="font-semibold text-gray-700">Type:</div>
            <div className="col-span-2">
              <span
                className={`badge ${
                  item.type === "Filter" ? "badge-filter" : "badge-equipment"
                }`}
              >
                {item.type}
              </span>
            </div>
          </div>

          {/* Notes */}
          {item.notes && (
            <div className="grid grid-cols-3 gap-4 pb-3 border-b">
              <div className="font-semibold text-gray-700">Notes:</div>
              <div className="col-span-2 text-gray-600">{item.notes}</div>
            </div>
          )}

          {/* Attributes */}
          {item.attributes && Object.keys(item.attributes).length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 text-lg">
                Attributes
              </h3>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                {Object.entries(item.attributes).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-3 gap-4">
                    <div className="font-semibold text-gray-700">{key}:</div>
                    <div className="col-span-2 text-gray-600">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Close Button */}
        <div className="mt-6 pt-4 border-t">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
