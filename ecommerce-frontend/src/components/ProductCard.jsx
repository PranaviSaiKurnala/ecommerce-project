import React from 'react';

function ProductCard({ product }) {
  return (
    <div className="card">
      <h4>{product.name}</h4>
      <span className="badge">{product.category}</span>
      <p>{product.description}</p>
      <div className="card-footer">
        <span className="price">${product.price}</span>
        <span className="stock">Qty: {product.stock}</span>
      </div>
    </div>
  );
}

export default ProductCard;