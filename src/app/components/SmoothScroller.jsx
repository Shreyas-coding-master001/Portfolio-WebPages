'use client';

import useLenis from "@/app/hooks/useLenis";

export default function SmoothScroller({children}) {
    useLenis();

    return (
        <>{children}</>
    );
}