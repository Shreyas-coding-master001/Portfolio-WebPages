"use client";

import React, {useRef} from 'react'
import TextRevel from './TextRevel.jsx';
import { IoIosHome } from "react-icons/io";
import { FcAbout } from "react-icons/fc";
import { IoIosContact } from "react-icons/io";
import gsap from '../libs/gsap.js';

const NavBar = () => {
    const lineRef1 = useRef(null);
    const lineRef2 = useRef(null);
    const lineRef3 = useRef(null);

    const handleMouseMove = (ele) => {
        
        let lineRef = null;
        if(ele.currentTarget.textContent.trim().toLowerCase() === "contact") lineRef = lineRef3.current;
        else if(ele.currentTarget.textContent.trim().toLowerCase() === "about") lineRef = lineRef2.current;
        else if(ele.currentTarget.textContent.trim().toLowerCase() === "home") lineRef = lineRef1.current;
        
        
        gsap.to(lineRef, {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.2,
            ease: "power1.in"
        })
    }

    const handleMouseLeave = (ele) => {
        
        let lineRef = null;
        if(ele.currentTarget.textContent.trim().toLowerCase() === "contact") lineRef = lineRef3.current;
        else if(ele.currentTarget.textContent.trim().toLowerCase() === "about") lineRef = lineRef2.current;
        else if(ele.currentTarget.textContent.trim().toLowerCase() === "home") lineRef = lineRef1.current;
        
        gsap.to(lineRef, {
            scaleX: 0,
            transformOrigin: "right center",
            duration: 0.2,
            ease: "power1.out"
        })
    }

  return (
    <div className='h-[4rem] flex items-center justify-between px-3'>
      {window.innerWidth > 768? 
      <>
        <div className="left ">
            <TextRevel className= "text-2xl font-extrabold"><h1>Shreyas Patil</h1></TextRevel>   
        </div> 
        <nav className="right flex items-center justify-around w-1/5">
            <TextRevel className="text-[1.1rem] cursor-pointer relative">
                <h3 onMouseEnter={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                >Home</h3>
                <span
                    ref={lineRef1}
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-white scale-x-0"
                />
            </TextRevel>
            <TextRevel className="text-[1.1rem] cursor-pointer relative">
                <h3 onMouseEnter={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                >About</h3>
                <span
                    ref={lineRef2}
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-white scale-x-0"
                />
            </TextRevel>
            <TextRevel className="text-[1.1rem] cursor-pointer relative">
                <h3 onMouseEnter={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                >Contact</h3>
                <span
                    ref={lineRef3}
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-white scale-x-0"
                />
            </TextRevel>
        </nav>
      </>
       :<>
            <div className="left ">
                <TextRevel className= "text-2xl font-bold"><h1>Shreyas Patil</h1></TextRevel>   
            </div> 
            <nav className="right flex items-center justify-around w-1/3">
                <TextRevel className="text-[1.1rem] cursor-pointer">
                    <IoIosHome />
                </TextRevel>
                <TextRevel className="text-[1.1rem] cursor-pointer">
                    <FcAbout />
                </TextRevel>
                <TextRevel className="text-[1.1rem] cursor-pointer">
                    <IoIosContact />
                </TextRevel>
            </nav>
        </>
       }
      
    </div>
  )
}

export default NavBar
