import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);

export {SplitText, ScrollTrigger, useGSAP};
export default gsap;