"use client";

import React, { useRef } from "react";
import gsap, { SplitText, useGSAP } from "../libs/gsap";

const TextHoverAnimation = ({
    children,
    className = "",
    duration = 0.2,
    ease = "power1.in",
    stagger = 0.05,
    trigger = "mount"
}) => {
    const root = useRef(null);
    const first = useRef(null);
    const second = useRef(null);
    const tl = useRef(null);
    const t2 = useRef(null);
    

    useGSAP(() => {
        const a = SplitText.create(first.current, { type: "words,chars" });
        const b = SplitText.create(second.current, { type: "words,chars" });

        const vars = { yPercent: -100, duration, ease, stagger };

        gsap.set(a.chars, {
            yPercent: 110,
            opacity: 0
        })

        tl.current = gsap.timeline({ paused: true })
            .to(a.chars, vars)
            .to(b.chars, vars, "<");

        t2.current = gsap.timeline({ paused: true })
            .to(a.chars, {
                yPercent: 0,
                opacity: 1,
                duration: 1.2,
                ease,
                stagger: {
                    each: 0.3,
                    from: "start"
                }
        });
        
        if(trigger === "mount") {
            t2.current?.play();
        }

        }, { scope: root, dependencies: [duration, ease, stagger], revertOnUpdate: true });

    return (
        <div
            ref={root}
            onMouseEnter={() => tl.current?.play()}
            onMouseLeave={() => tl.current?.reverse()}
            className={`relative overflow-hidden whitespace-nowrap ${className}`}
        >
            {/* must be a plain div, not TextRevel */}
            <div ref={first}>{children}</div>
            <div ref={second} aria-hidden="true" className="absolute left-0 top-full">
                {children}
            </div>
        </div>
    );
};

export default TextHoverAnimation;