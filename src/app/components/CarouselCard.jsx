import React, { useRef, useEffect } from 'react'
import TextRevel from './TextRevel';
import gsap from '../libs/gsap';

const CarouselCard = ({project}) => {
    const CARD_W = 200, CARD_H = 280, SCALE = 1.35;

    const cardRef = useRef(null);
    const numberRef = useRef(null);
    const titleRef = useRef(null);
    const subTitRef = useRef(null);

    const onEnter = () => {

        gsap.to(cardRef.current, {
            width: CARD_W * SCALE,
            height: CARD_H * SCALE,
            duration: 0.45,
            ease: "power3.out"
        });        

        numberRef.current?.play();
        titleRef.current?.play();
        subTitRef.current?.play();
    }

    const onLeave = () => {

        gsap.to(cardRef.current, {
            width: CARD_W,
            height: CARD_H,
            duration: 0.45,
            ease: "power3.in"
        });        

        numberRef.current?.reverse();
        titleRef.current?.reverse();
        subTitRef.current?.reverse();
    }

  return (
    <div ref={cardRef} 
    onMouseEnter={onEnter}
    onMouseLeave={onLeave}
    style={{
        width: CARD_W, 
        height: CARD_H, 
        flexShrink: 0, 
        overflow: "visible",
        cursor: "pointer"
    }}
    className='relative'
    >
      {/* Title Section */}
      <div style={{bottom: "calc(100% + 3rem)"}} 
         className='absolute left-0 flex flex-col gap-2'
      >
        <TextRevel ref={numberRef} duration="0.5" trigger="maunal" splitby="chars">{project.id}</TextRevel>
        <TextRevel ref={titleRef} duration="0.5" trigger="maunal" splitby="words">{project.title}</TextRevel>
        <TextRevel ref={subTitRef} duration="0.5" trigger="maunal" splitby="words">{project.subtitle}</TextRevel>
      </div>

      {/* Image Section */}
      <div style={{height: "100%", width: "100%" }} className='bg-amber-500'>
        <img src={project.coverImage} alt={`${project.title} Image`} 
         className='h-[100%] w-[100%] object-cover'
        />
      </div>
    </div>
  )
}

export default CarouselCard;