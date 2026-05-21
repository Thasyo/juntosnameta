import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
    children: React.ReactNode;
    scrollAmount?: number;
    paddingX?: string;
}

export const DashboardCarousel = ({ children, scrollAmount = 320, paddingX = "px-4 sm:px-8" }: Props) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const updateScrollState = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
    };

    useEffect(() => {
        updateScrollState();
        const el = scrollRef.current;
        if (!el) return;
        const observer = new ResizeObserver(updateScrollState);
        observer.observe(el);
        return () => observer.disconnect();
    }, [children]);

    const scroll = (dir: "left" | "right") => {
        scrollRef.current?.scrollBy({
            left: dir === "right" ? scrollAmount : -scrollAmount,
            behavior: "smooth",
        });
    };

    return (
        <div className="relative">
            {/* Left fade + arrow — desktop only */}
            <div
                className={`absolute left-0 top-0 bottom-3 w-14 bg-gradient-to-r from-white to-transparent z-10 items-center justify-start pl-1 transition-opacity duration-200 hidden sm:flex ${
                    canScrollLeft ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
            >
                <button
                    onClick={() => scroll("left")}
                    aria-label="Anterior"
                    className="flex items-center justify-center w-9 h-9 bg-white border border-emerald-200 text-emerald-600 rounded-full shadow-md hover:bg-emerald-50 hover:border-emerald-400 active:scale-95 transition-all"
                >
                    <ChevronLeft className="h-4 w-4" />
                </button>
            </div>

            {/* Scrollable track */}
            <div
                ref={scrollRef}
                className={`flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory no-scrollbar ${paddingX}`}
                style={{ WebkitOverflowScrolling: "touch" }}
                onScroll={updateScrollState}
            >
                {children}
            </div>

            {/* Right fade + arrow — desktop only */}
            <div
                className={`absolute right-0 top-0 bottom-3 w-14 bg-gradient-to-l from-white to-transparent z-10 items-center justify-end pr-1 transition-opacity duration-200 hidden sm:flex ${
                    canScrollRight ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
            >
                <button
                    onClick={() => scroll("right")}
                    aria-label="Próximo"
                    className="flex items-center justify-center w-9 h-9 bg-white border border-emerald-200 text-emerald-600 rounded-full shadow-md hover:bg-emerald-50 hover:border-emerald-400 active:scale-95 transition-all"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
};
