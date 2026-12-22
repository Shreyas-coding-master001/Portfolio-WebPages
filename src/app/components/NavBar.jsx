import React from 'react'
import TextRevel from './TextRevel.jsx';
import { IoIosHome } from "react-icons/io";
import { FcAbout } from "react-icons/fc";
import { IoIosContact } from "react-icons/io";
import TextHoverAnimation from './TextHoverAnimation.jsx';
import { screenWidth } from '../hooks/useScreenSize.js';

const NavBar = () => {
    
  return (
    <div className='h-[4rem] flex items-center justify-between px-3'>
      {screenWidth > 768? 
      <>
        <div className="left">
            <TextRevel className= "text-2xl font-extrabold"><h1>Shreyas Patil</h1></TextRevel>   
        </div> 
        <nav className="right flex items-center justify-around w-1/5">
            <TextRevel className="text-[1.1rem] cursor-pointer relative">
               <TextHoverAnimation>
                 <h3 >Home</h3>
               </TextHoverAnimation>
            </TextRevel>
            <TextRevel className="text-[1.1rem] cursor-pointer relative">
               <TextHoverAnimation>
                 <h3 >About</h3>
               </TextHoverAnimation>
            </TextRevel>
            <TextRevel className="text-[1.1rem] cursor-pointer relative">
               <TextHoverAnimation >
                 <h3 >Contact</h3>
               </TextHoverAnimation>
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

export default NavBar;
