import Image from "next/image";
import TextRevel from "./components/TextRevel";
import InfiniteCarousel from "./components/InfiniteCarousel";
import { project } from "./data/projects";
import TextHoverAnimation from "./components/TextHoverAnimation";

export default function Home() {
  return (
   <main className="flex justify-center items-start relative">
        <InfiniteCarousel projects={project}/>
    </main>
  );
}
