import React, { useState, useEffect } from "react";
import "../styles/book-banner.css";

export default function BookBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const BANGLADESH_SCROLL_END = 420;
    let scrollListener = null;

    const showBanner = () => {
      if (window.pageYOffset >= BANGLADESH_SCROLL_END) {
        setIsVisible(true);
      } else {
        scrollListener = () => {
          if (window.pageYOffset >= BANGLADESH_SCROLL_END) {
            setIsVisible(true);
            window.removeEventListener("scroll", scrollListener);
            scrollListener = null;
          }
        };
        window.addEventListener("scroll", scrollListener, { passive: true });
      }
    };

    const timer = setTimeout(showBanner, 3000);

    return () => {
      clearTimeout(timer);
      if (scrollListener) window.removeEventListener("scroll", scrollListener);
    };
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
        Got a problem technology could solve? Let&apos;s figure it out →
      </a>
    </div>
  );
}
