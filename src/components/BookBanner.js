import React, { useState, useEffect } from "react";
import logo from "../images/ababil-tech-logo.png";
import "../styles/book-banner.css";

export default function BookBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="book-banner">
      <a
        href="https://wa.me/8801690070097"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={logo} alt="Ababil Tech" className="banner-logo" />
        Available for new projects · Let&apos;s talk →
      </a>
    </div>
  );
}
