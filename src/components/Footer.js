import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {year} Cedar Café. All rights reserved.</p>
        <p className="footer-sub">
          React.js project following the course syllabus: components, routing,
          hooks, forms, and lists.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
