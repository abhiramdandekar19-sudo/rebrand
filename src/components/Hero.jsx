import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "./css/Hero.css";

function Hero() {
    const scope = useRef();

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Intro Animation
            const tl = gsap.timeline();
            tl.from(".head-h1", {
                y: 100,
                opacity: 0,
                stagger: 0.05,
                ease: "expo.out",
                duration: 1
            });
        }, scope);
        return () => ctx.revert();
    }, []);

    // High-Complex Hover Function
    const handleHover = (e) => {
        gsap.to(e.target, {
            y: -20,
            scale: 1.3,
            rotation: Math.random() * 10 - 5, // Random slight tilt
            color: "#fdf0d5", // Contrast change
            duration: 0.4,
            ease: "back.out(3)" // Elastic "pop" effect
        });
    };

    const handleHoverExit = (e) => {
        gsap.to(e.target, {
            y: 0,
            scale: 1,
            rotation: 0,
            color: "#fff",
            duration: 0.6,
            ease: "elastic.out(1, 0.3)" // Soft bouncy return
        });
    };

    const title = "Rebrand";

    return (
        <div className="hero" ref={scope}>
            <div className="Headline">
                <h1>
                    {title.split("").map((char, index) => (
                        <span 
                            key={index} 
                            className="head-h1"
                            onMouseEnter={handleHover}
                            onMouseLeave={handleHoverExit}
                        >
                            {char === " " ? "\u00A0" : char}
                        </span>
                    ))}
                </h1>
            </div>
        </div>
    );
}

export default Hero;