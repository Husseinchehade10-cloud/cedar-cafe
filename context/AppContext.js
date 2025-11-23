import React, { createContext, useEffect, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");
  const [reviews, setReviews] = useState([]);
  const [showLogo, setShowLogo] = useState(true);

  useEffect(() => {
    console.log(`[Cafe] Theme: ${theme} | Reviews count: ${reviews.length}`);
  }, [theme, reviews]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleLogoVisibility = () => {
    setShowLogo((prev) => !prev);
  };

  const addReview = (review) => {
    setReviews((prev) => [review, ...prev]);
  };

  const value = {
    theme,
    toggleTheme,
    reviews,
    addReview,
    showLogo,
    toggleLogoVisibility,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
