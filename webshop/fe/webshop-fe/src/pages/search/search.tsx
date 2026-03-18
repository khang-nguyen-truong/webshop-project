import { useState } from "react";
import { Link } from "react-router-dom";
import { searchProducts } from "../../services/product.js";
import { TProduct } from "../../types/Product.js";
import { ProductCard } from "../products/product_list.js";

export default function Search() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<TProduct[]>([])

  const search = async () => {
    if (!query) return;

    setLoading(true);
    setProducts([])

    searchProducts(query)
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false))
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>Products AI Search</h1>

      <p>
        <Link to={`/cart`}>
          <button>Cart</button>
        </Link>
      </p>

      <input
        style={{ width: "80%", padding: "10px" }}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search any product..."
      />

      <button
        onClick={search}
        style={{ padding: "10px 20px", marginLeft: "10px" }}
      >
        Search
      </button>

      {loading && <p>Loading...</p>}


      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}