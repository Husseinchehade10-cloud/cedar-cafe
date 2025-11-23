import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "../styles/Home.css";

const Home = () => {
  const { reviews } = useContext(AppContext);
  const latestReviews = reviews.slice(0,10);

  return (
    <section>
      <h1 className="page-title">Welcome to Cedar Café</h1>
      <p className="page-subtitle">
        A cozy place for coffee, desserts, and guest reviews.
      </p>

      <div className="card home-about">
        <h2>About Our Café</h2>
        <p className="home-text">
          Cedar Café is a small Lebanese coffee shop concept. This website shows
          our branches, menu items, and allows visitors to share their feedback
          using the Contact page form.
        </p>
      </div>

      <div className="card home-reviews">
        <h2>What Guests Say</h2>

        {latestReviews.length === 0 ? (
          <p className="home-text">
            No feedback yet. Visit the Contact page and leave your first review!
          </p>
        ) : (
          <ul className="reviews-list">
            {latestReviews.map((review, index) => (
              <li key={index} className="review-item">
                <div className="review-header">
                  <span className="review-name">{review.name}</span>
                  <span className="review-rating">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </span>
                </div>
                <p className="review-message">{review.message}</p>
                <small className="review-email">{review.email}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Home;
