import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import "../styles/Contact.css";

const initialvalue = {
  name: "",
  email: "",
  rating: "5",
  message: "",
}
const Contact = () => {
  const [formData, setFormData] = useState(initialvalue);
  const [submitted, setSubmitted] = useState(false);
  const { addReview } = useContext(AppContext);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
      alert(JSON.stringify(formData))

    const review = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      rating: Number(formData.rating),
      message: formData.message.trim(),
    };

    addReview(review);
    setSubmitted(true);
    setFormData(initialvalue);
  };

  return (
    <section>
      <h1 className="page-title">Contact & Feedback</h1>
      <p className="page-subtitle">
        If you enjoyed the food or drinks, you can leave a short review
        here. Your feedback will appear on the Home page.
      </p>

      <div className="card contact-card">
        <form className="contact-form" onSubmit={handleSubmit} >
          <div className="form-row">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com" required
            />
          </div>

          <div className="form-row">
            <label htmlFor="rating">How was your experience?</label>
            <select
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              required
            >
              <option value="5">★★★★★ (Excellent)</option>
              <option value="4">★★★★☆ (Very good)</option>
              <option value="3">★★★☆☆ (Good)</option>
              <option value="2">★★☆☆☆ (Okay)</option>
              <option value="1">★☆☆☆☆ (Bad)</option>
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="message">Your comment</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your feedback about the café..."
              required
            />
           
          </div>

          <button type="submit" className="btn-primary">
            Send Feedback
          </button>

          { submitted?
            <p className="success-text">
              Thank you! Your feedback has been added to the reviews section.
            </p>:
            <p>We care your feedback</p>
          }
        </form>
      </div>
    </section>
  );
};

export default Contact;
