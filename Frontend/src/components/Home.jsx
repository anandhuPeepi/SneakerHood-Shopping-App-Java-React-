import { useContext, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiSneakerLight } from "react-icons/pi";
import AppContext from "../Context/Context";
import api from "../axios";
import OfferSlider from "./OfferSlider";
import "./Home.css";

const categories = ["", "Casual", "Sports", "Running", "Basketball", "Limited Edition"];
const euroPrice = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });

function ProductImage({ product }) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className="sh-product-image">
      {product.imageType && !unavailable ? (
        <img
          src={`${api.defaults.baseURL}/product/${product.id}/image`}
          alt={product.name}
          loading="lazy"
          onError={() => setUnavailable(true)}
        />
      ) : (
        <PiSneakerLight aria-hidden="true" />
      )}
    </div>
  );
}

export default function Home({ selectedCategory, onSelectCategory }) {
  const { data, isError, isLoading, addToCart, refreshData, totalPages } =
    useContext(AppContext);
  const [page, setPage] = useState(0);
  const [cartStatus, setCartStatus] = useState("");
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash === "#catalog") document.getElementById("catalog").scrollIntoView();
  }, [hash, key]);

  useEffect(() => {
    refreshData(page, 8, selectedCategory);
  }, [refreshData, page, selectedCategory]);

  const changePage = (nextPage) => {
    setPage(nextPage);
    document.getElementById("catalog").scrollIntoView();
  };

  return (
    <main className="sh-home">
      <section className="sh-hero" aria-labelledby="sh-headline">
        <div className="sh-hero-copy">
          <h1 id="sh-headline">The city<br />is yours.</h1>
          <p>From early runs to late nights. Find your next pair.</p>
          <a className="sh-cta" href="#catalog">Shop sneakers</a>
        </div>
        <div className="sh-hero-media">
          <img
            src={`${import.meta.env.BASE_URL}street-runner.webp`}
            alt="A runner in ivory and lime sneakers on a concrete rooftop"
            fetchPriority="high"
          />
        </div>
      </section>

      <OfferSlider />

      <section className="sh-catalog" id="catalog" aria-labelledby="sh-catalog-title">
        <div className="sh-section-heading">
          <h2 id="sh-catalog-title">Shop sneakers</h2>
          <div className="sh-filters" role="group" aria-label="Filter by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => onSelectCategory(category)}
              >
                {category || "All sneakers"}
              </button>
            ))}
          </div>
        </div>

        <div aria-busy={isLoading}>
          {isError ? (
            <p className="sh-message" role="alert">Couldn’t load the catalog. Please try again.</p>
          ) : isLoading ? (
            <p className="sh-message" role="status">Loading sneakers…</p>
          ) : data.length === 0 ? (
            <p className="sh-message">No sneakers in this category yet.</p>
          ) : (
            <div className="sh-products">
              {data.map((product) => (
                <article className="sh-product" key={product.id}>
                  <Link className="sh-product-link" to={`/product/${product.id}`}>
                    <ProductImage product={product} />
                    <div className="sh-product-title">
                      <h3>{product.name?.trim() || "Unnamed sneaker"}</h3>
                      <p>{euroPrice.format(product.price)}</p>
                    </div>
                    <p className="sh-product-meta">
                      {[product.brand, product.category].filter(Boolean).join(" · ")}
                    </p>
                  </Link>
                  <button
                    className="sh-cart-button"
                    type="button"
                    disabled={!product.productAvailable}
                    onClick={() => {
                      addToCart(product);
                      setCartStatus(`${product.name?.trim() || "Sneaker"} added to cart.`);
                    }}
                  >
                    {product.productAvailable ? "Add to cart" : "Out of stock"}
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
        <p className="visually-hidden" role="status">{cartStatus}</p>

        {totalPages > 1 && (
          <nav className="sh-pages" aria-label="Catalog pages">
            <button type="button" disabled={page === 0 || isLoading} onClick={() => changePage(page - 1)}>
              Previous
            </button>
            <p>Page {page + 1} of {totalPages}</p>
            <button type="button" disabled={page + 1 >= totalPages || isLoading} onClick={() => changePage(page + 1)}>
              Next
            </button>
          </nav>
        )}
      </section>
      <footer className="sh-footer">
        <strong>SneakerHood</strong>
        <a href="#catalog">Shop sneakers</a>
      </footer>
    </main>
  );
}
