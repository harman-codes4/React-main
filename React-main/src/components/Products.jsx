import products from "./Data";

function Products() {
  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div key={product.id}>
          <img src={product.image} alt={product.name} />

          <h2>{product.name}</h2>

          <p>{product.description}</p>

          <p>Brand: {product.brand}</p>

          <p>
            Rating: ⭐ {product.rating} ({product.reviews})
          </p>

          <p>
            Price: ₹{product.price}{" "}
            <del>₹{product.originalPrice}</del>
          </p>

          <button disabled={!product.inStock}>
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;