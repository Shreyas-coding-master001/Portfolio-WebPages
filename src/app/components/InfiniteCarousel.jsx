"use client";

import React, { useEffect, useRef } from 'react'
import CarouselCard from './CarouselCard';
import gsap from '../libs/gsap';

const InfiniteCarousel = ({projects}) => {
    const CARD_W = 200, CARD_H = 280, SCALE = 1.35,
    DURATION = 25, CARD_GAP = 20;

    const TRACK_H = CARD_H + SCALE;

    const trackRef = useRef(null);
    const tweenRef = useRef(null);

    const double = [...projects, ...projects];

    useEffect(() => {
        const singleWidth = projects.length * (CARD_W + CARD_GAP);

        tweenRef.current = gsap.to(trackRef.current, {
            x: -singleWidth,
            duration: DURATION,
            repeat: -1,
        });

        return () => tweenRef.current?.kill();
    }, [projects]);


  return (
    <div 
    style={{
        padding: `${TRACK_H * 1.2}px 0 24px`,
    }}
    className='TRACK overflow-hidden'>
      <div
        style={{
            height:`${TRACK_H * 1.2}px`,
            width: "max-content",
            gap: `${CARD_GAP}px`
        }}
        className='flex justify-center items-center' 
        ref={trackRef}
      >
        {double.map((project, idx) => {
            return(
                <div key={idx}>
                    <CarouselCard project={project}/>
                </div>
            );
        })}
      </div>
    </div>
  )
}

export default InfiniteCarousel
