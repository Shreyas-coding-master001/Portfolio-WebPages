"use client";

import React, { useEffect, useRef } from 'react'
import gsap, {SplitText, useGSAP} from '../libs/gsap';
import { Timeline } from 'gsap/gsap-core.js';

const TextHoverAnimation = ({
        className,
        trigger= "hover",
        Duration= 0.2,
        Ease= "power1.in",
        delay= 0.2,
        stagger= 0.05,
        children,
        TextVisible = children,
        ref
    }) => {

    const content = useRef(null);
    const contentChild1 = useRef(null);
    const contentChild2 = useRef(null);
    const splitChar = useRef(null);
    const splitChar2 = useRef(null);
    const t1ref = useRef(null);

    useEffect(() => {
        splitChar.current = SplitText.create(contentChild1.current, {
            type: "chars",
            lineThreshold: 0.3,
        });

        splitChar2.current = SplitText.create(contentChild2.current, {
            type: "chars",
            lineThreshold: 0.3,
        });

        t1ref.current = gsap.timeline({
            paused: true,
            defaults: {delay}
        });        

        t1ref.current.to(splitChar.current.chars, {
            yPercent: -100,
            duration: Duration,
            ease: Ease,
            stagger: 0.02,
            overwrite: true,
            stagger: {
                each: stagger,
                from: "start"
            }
        });
        t1ref.current.to(splitChar2.current.chars, {
            yPercent: -100,
            duration: Duration,
            ease: Ease,
            stagger: 0.02,
            overwrite: true,
            stagger: {
                each: stagger,
                from: "start"
            }
        }, "-=0.6")

        return () => {
            splitChar.current?.revert();
            splitChar2.current?.revert();
            t1ref.current?.kill();
        };
    }, [children]);

    function handleMouseEnter() {
        if (!splitChar.current || !splitChar2.current) return;

        t1ref.current?.play();
    }

    function handleMouseLeave() {
        if (!splitChar.current || !splitChar2.current) return;

        t1ref.current?.reverse();
    }

  return (
    <div ref={content}
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    className={`${className}   overflow-hidden whitespace-nowrap flex flex-col flex-1`}>
        <div ref={contentChild1} className='pointer-events-none flex flex-col'>
            {children}
        </div>

        <div ref={contentChild2}
        aria-hidden="true" className="pointer-events-none absolute left-0 top-full ">
            {TextVisible}
        </div>
    </div>
  )
}

export default TextHoverAnimation;
