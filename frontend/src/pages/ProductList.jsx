import { useEffect, useState } from "react";
import client from "../api/client";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    client.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Couldn't load products: {error}</p>;

  return (
    <div className="product-grid">
      {products.length === 0 && <p>No products yet — add some via the backend.</p>}
      {products.map((p) => (
        <div key={p.id} className="product-card">
   <img
    src={p.imageUrl || "https://via.placeholder.com/300x200?text=No+Image"}
    alt={p.name}
    className="product-image"
  />
  {p.categoryName && <span className="category-badge">{p.categoryName}</span>}
  <h3>{p.name}</h3>
  <p>{p.description}</p>
  <span className="product-price">{p.price}</span>
</div>
      ))}
    </div>
  );
}
