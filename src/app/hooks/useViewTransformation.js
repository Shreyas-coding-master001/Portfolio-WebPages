"use client";

import React, { useCallback } from 'react'
import gsap from '../libs/gsap';
import { useRouter } from 'next/navigation';

function createStrips(NoStrips = 7) {
    const overlay = document.createElement("div");
    overlay.id = "page-transition-overlay";
    overlay.style.cssText = `
        position: fixed;
        z-index: 999;
        pointer-events : none;
        inset: 0;       //top: 0; right: 0; bottom: 0; left: 0;
        display: flex;
    `;

    for(let i=1; i<= NoStrips; i++ ) {
        let strips = document.createElement("div");
        strips.style.cssText = `
            height: 100%;
            background-color: #ededed;
            transform: scaleY(0);   
            flex: 1;        //This flex: 1 1 0 {flex-grow: 1,flex-shrik: 1, flex-basis: 0%}
            transform-origin: bottom;
        `;

        overlay.appendChild(strips);
    }

    document.body.appendChild(overlay);

    return overlay;
}

const removeOverlay = () => {
    const ele = document.getElementById("page-transition-overlay");
    if(ele) ele.remove();
}

const getTrans = () => {
    let fromTrasitionArray = ["start", "end", "edges", "center", "random"],
    fromTrans = Math.random(Math.floor(fromTrasitionArray.length));

    return fromTrans;
}

const useViewTransformation = (NoStrips) => {
    const router = useRouter();
    
    const navigateto = useCallback((href) => {
        let fromTrans = getTrans() || "start";
        const overlay = createStrips(NoStrips),
        strips = Array.from(overlay.children);

        gsap.to(strips, {
            scaleY: 1,
            ease: "power1.in",
            duration: 0.35,
            stagger: {
                each: 0.03,
                from: fromTrans
            },

            onComplete: () => {
                router.push(href);

                gsap.to(strips, {
                    scaleY: 0,
                    ease: "power1.out",
                    duration: 0.35,
                    delay: 0.5,
                    stagger: {
                        each: 0.03,
                        from: fromTrans
                    },
                    transformOrigin: "top",
                    onComplete: removeOverlay
                });
            }
        });
        


    }, [router]);

  return {navigateto};
}

export default useViewTransformation
