import React from 'react'
import TextRevel from './TextRevel.jsx';
import { IoIosHome } from "react-icons/io";
import { FcAbout } from "react-icons/fc";
import { IoIosContact } from "react-icons/io";
import TextHoverAnimation from './TextHoverAnimation.jsx';

const NavBar = () => {
  return (
    <div className='h-[4rem] flex items-center justify-between px-3'>
        <div className="left">
            <TextRevel className="text-2xl font-bold md:font-extrabold"><h1>Shreyas Patil</h1></TextRevel>
        </div>
        <nav className="right hidden items-center justify-around w-1/5 md:flex">    
            <TextHoverAnimation trigger='mount' className="text-[1.1rem] cursor-pointer relative">
              <h3>Home</h3>
            </TextHoverAnimation>
               <TextHoverAnimation trigger="mount" className="text-[1.1rem] cursor-pointer relative">
                 <h3 >About</h3>
               </TextHoverAnimation>
               <TextHoverAnimation trigger="mount" className="text-[1.1rem] cursor-pointer relative">
                 <h3 >Contact</h3>
               </TextHoverAnimation>
        </nav>
        <nav aria-label="Primary navigation" className="right flex items-center justify-around w-1/3 md:hidden">
            <span><IoIosHome /></span>
            <span><FcAbout /></span>
            <span><IoIosContact /></span>
        </nav>
    </div>
  )
}

export default NavBar;
