import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./css/ticker.css";

function Ticker() {
  const tickerRef = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // The key: xPercent -50 works because the content is 2x the width of the unique items
      gsap.to(".ticker-wrapper", {
        xPercent: -50, 
        repeat: -1,
        duration: 15, // Increase for slower, "premium" feel
        ease: "none",
      });
    }, tickerRef);

    return () => ctx.revert();
  }, []);

  // Define your items once to keep code clean
  const items = [
    "Web Development",
    "UI/UX Design",
    "App Development",
    "Animations",
  ];

  return (
    <div className="ticker" ref={tickerRef}>
      {/* The wrapper that actually moves */}
      <div className="ticker-wrapper">
        {/* Original Set */}
        <div className="ticker-content">
          {items.map((item, i) => (
            <span key={i}>{item} </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Ticker;