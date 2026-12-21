"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react'
import CarouselCard from './CarouselCard';
import gsap from '../libs/gsap';

const InfiniteCarousel = ({projects}) => {
  let screenSize = null;
  useCallback(() => {
    screenSize = window.innerWidth;
  });

    const CARD_W = Math.floor(screenSize/3.5) || 320, CARD_H = 280, SCALE = 1.35,
    DURATION = 25, CARD_GAP = 30;

    const TRACK_H = CARD_H + SCALE;

    const trackRef = useRef(null);
    const tweenRef = useRef(null);

    const double = [...projects, ...projects];

    useEffect(() => {
        const singleWidth = projects.length * (CARD_W + CARD_GAP);

        tweenRef.current = gsap.to(trackRef.current, {
            x: -singleWidth,
            duration: DURATION,
            ease: "none",
            repeat: -1,
        });

        return () => tweenRef.current?.kill();
    }, [projects]);


    function onHoverStart() {
      tweenRef.current?.pause();
    }

    function onHoverEnd() {
      tweenRef.current?.play();
    }

  return (
    <div 
    style={{
        padding: `${TRACK_H * 0.8}px 0 24px`,
    }}
    className='TRACK overflow-hidden h-fit'>
      <div
        style={{
            height:`${TRACK_H * 1.5}px`,
            width: "max-content",
            gap: `${CARD_GAP}px`
        }}
        className={`track flex justify-center items-center `} 
        ref={trackRef}
      >
        {double.map((project, idx) => {
            return(
                <div key={idx} className='h-fit w-fit'>
                    <CarouselCard project={project} onHoverStart={onHoverStart} onHoverEnd={onHoverEnd}/>
                </div>
            );
        })}
      </div>
    </div>
  )
}

export default InfiniteCarousel
