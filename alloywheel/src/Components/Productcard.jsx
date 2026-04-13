import React from "react";
import { Link } from "react-router-dom";

const Productcard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} className="product-link">

        <div className="product-image">
          <img
            src={product.images?.[0]}
            alt={product.name}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://via.placeholder.com/300x200?text=Wheel+Image";
            }}
          />
        </div>

        <div className="product-info">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-price">
            Rs. {product.price.toLocaleString()}
          </p>
        </div>

      </Link>

      <div className="product-actions">
        <Link
          to={`/product/${product._id}`}
          className="btn btn-outline view-details-btn"
        >
          View Details
        </Link>

        <button
          onClick={(e) => onAddToCart(product, e)}
          className="btn btn-primary add-to-cart-btn"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Productcard;