"use client";

import React, { useRef, useEffect, useState } from 'react'
import TextRevel from './TextRevel';
import gsap from '../libs/gsap';
import useViewTransformation from '../hooks/useViewTransformation';
import useScreenSize from '../hooks/useScreenSize';

const CarouselCard = ({project, onHoverStart, onHoverEnd}) => {
    let CARD_W = 320, CARD_H = 250, SCALE = 1.35;
    const {width} = useScreenSize();

    const [isMobile, setIsMobile] = useState(
      () => width < 768
    );

    if(isMobile) {
      CARD_W = 220;
      CARD_H = 180;
      SCALE = 1.35;
    }


    const cardRef = useRef(null);
    const numberRef = useRef(null);
    const titleRef = useRef(null);
    const imgRef = useRef(null);

    const onEnter = () => {
      onHoverStart();

        gsap.to(cardRef.current, {
            width: CARD_W * SCALE,
            height: CARD_H * SCALE,
            duration: 0.45,
            ease: "power3.out"
        });        

        gsap.to(imgRef.current, {
          scale: 1, 
          ease: "power1.in",
          duration: 0.57
        })

        numberRef.current?.play();
        titleRef.current?.play();
    }

    const onLeave = () => {

      onHoverEnd();
      
        gsap.to(imgRef.current, {
          scale: 1.6, 
          ease: "power1.Out",
          duration: 0.4
        })


        gsap.to(cardRef.current, {
            width: CARD_W,
            height: CARD_H,
            duration: 0.45,
            ease: "power3.in"
        });       

        numberRef.current?.reverse();
        titleRef.current?.reverse();
    }

    const {navigateto} = useViewTransformation();
    const handleClick = () => {
      navigateto(`/projects/${project.slug}`);
    }

  return (
    <div ref={cardRef} 
    onMouseEnter={onEnter}
    onMouseLeave={onLeave}
    onClick={handleClick}
    style={{
        width: CARD_W, 
        height: CARD_H, 
        flexShrink: 0, 
        overflow: "visible",
        cursor: "pointer"
    }}
    className='relative '
    >

      {/* Title Section */}
        <div style={{bottom: "calc(100% + 3rem)"}} 
          className='absolute left-0 flex flex-col gap-2 pointer-events-none z-50'
        >
          <TextRevel ref={numberRef} duration="0.5" trigger="maunal" splitby="chars"
          className="text-2xl font-inter" reverseSpeed = "2"
          > <h3>{project.id}</h3>
          </TextRevel>
          <TextRevel ref={titleRef} duration="0.3 " trigger="maunal" splitby="words" reverseSpeed = "2">
            <h2 className='text-2xl'>{project.title}</h2>
            <h3 className="text-gray-500">{project.subtitle}</h3>
          </TextRevel>
        </div>

      {/* Image Section */}
      <div style={{height: "100%", width: "100%" }} className=' relative overflow-hidden'>
  
        <img 
        ref={imgRef} src={project.coverImage} 
        alt={`${project.title} Image`} 
         className='h-full w-full object-cover pointer-events-none z-10 scale-[1.6]'
        />
      </div>
    </div>
  )
}

export default CarouselCard;