'use client';

import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import gsap, { ScrollTrigger, SplitText, useGSAP } from '@/app/libs/gsap.js';

const TextRevel = forwardRef(({
    children,
    className = "",
    splitby = "words",
    scrollStart = "top 50%", //Top of element hits the 50% of the screen.
    delay = "0.4",
    ease = "power1",
    duration= "1.2",
    stagger = 0.3,
    trigger = "mount",
    reverseSpeed= 1,

}, ref) => {

    const wrapperRef = useRef(null);
    const t1Ref = useRef(null);
    const splitRef = useRef(null);

    useImperativeHandle(ref, () => {
        return {
            play: () => t1Ref.current?.play(),
            reverse: () => t1Ref.current?.timeScale(reverseSpeed).reverse(),
            pause: () => t1Ref.current?.pause()
        }
    })

    useGSAP(() => {
        splitRef.current = SplitText.create(wrapperRef.current, {
            type: splitby,
            lineThreshold: 0.3
        });

        let elements = splitRef.current[splitby];

        gsap.set(elements, {
            yPercent: 110,
            opacity: 0
        })

        t1Ref.current = gsap.timeline({
            paused: true,
            defaults: { delay }
        });

        t1Ref.current.to(elements, {
            yPercent: 0,
            opacity: 1,
            duration,
            ease,
            stagger: {
                each: stagger,
                from: "start"
            }
        })

        if(trigger === 'mount') {
            t1Ref.current.play();
        }

        if(trigger === 'scroll') {
            ScrollTrigger.create({
                trigger: wrapperRef.current,
                start: scrollStart,
                once: true,
                onEnter: () => t1Ref.current?.play()
            });
        }

        return() => {
            t1Ref.current?.kill();
            splitRef.current?.revert();
        }

    }, {scope: wrapperRef, dependencies: [splitby, trigger, stagger, duration]})

    

    return (
        <div ref={wrapperRef} className= {`overflow-hidden ${className}`} >  
            {children}
        </div>
    )
});

export default TextRevel;
