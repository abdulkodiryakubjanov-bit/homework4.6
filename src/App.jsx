import { useEffect, useState } from "react";
import ProductCard from "./ProductCard.jsx";

const PRODUCTS_URL = "https://dummyjson.com/products";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Не удалось загрузить товары (${response.status})`);
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Не удалось загрузить товары.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  return (
    <main className="page">
      <header className="page-header">
        <div className="eyebrow">ВЫБОР НА КАЖДЫЙ ДЕНЬ</div>
        <h1>Каталог товаров</h1>
        <p className="page-description">
          Находите то, что подходит именно вам
        </p>
      </header>

      {loading && (
        <p className="status-message" role="status">
          Загрузка...
        </p>
      )}

      {!loading && error && (
        <p className="status-message error-message" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          <p className="results-count">
            Товаров в каталоге: <strong>{products.length}</strong>
          </p>
          <section className="product-grid" aria-label="Список товаров">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        </>
      )}
    </main>
  );
}

export default App;
