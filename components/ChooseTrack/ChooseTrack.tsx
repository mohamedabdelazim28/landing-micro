"use client";

import React, { useState, useRef, useLayoutEffect, useCallback, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ChooseTrack.module.css";
import { ARENAS } from "./arenas.data";
import ArenaCard from "./ArenaCard";

gsap.registerPlugin(ScrollTrigger);

export default function ChooseTrack() {
    const [canGoForward, setCanGoForward] = useState(true);
    const [canGoBackward, setCanGoBackward] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const viewAllRef = useRef<HTMLAnchorElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const hasAnimatedInitial = useRef(false);

    /* ── Collect card refs ── */
    const setCardRef = useCallback(
        (index: number) => (el: HTMLDivElement | null) => {
            cardRefs.current[index] = el;
        },
        [],
    );

    /* ── Navigation: scroll by one card width ── */
    const getCardWidth = () => {
        if (!sliderRef.current) return 0;
        const firstItem = sliderRef.current.querySelector<HTMLElement>(
            "[data-slider-item]",
        );
        if (!firstItem) return sliderRef.current.clientWidth / 5;
        return firstItem.offsetWidth + 20; // card width + gap
    };

    const goToPrev = useCallback(() => {
        const container = sliderRef.current;
        if (!container || !canGoBackward) return;
        container.scrollTo({
            left: Math.max(container.scrollLeft - getCardWidth(), 0),
            behavior: "smooth",
        });
    }, [canGoBackward]);

    const goToNext = useCallback(() => {
        const container = sliderRef.current;
        if (!container || !canGoForward) return;
        container.scrollTo({
            left: container.scrollLeft + getCardWidth(),
            behavior: "smooth",
        });
    }, [canGoForward]);

    /* ── Sync arrow states on scroll ── */
    useEffect(() => {
        const container = sliderRef.current;
        if (!container) return;

        const update = () => {
            const maxScroll = container.scrollWidth - container.clientWidth;
            setCanGoForward(container.scrollLeft < maxScroll - 2);
            setCanGoBackward(container.scrollLeft > 2);
        };

        update(); // initial
        container.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);

        return () => {
            container.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    /* ── Autoplay ── */
    useEffect(() => {
        const container = sliderRef.current;
        if (!container) return;

        let animationFrame: number;
        let speed = 0.5;

        const autoScroll = () => {
            if (!isHovered) {
                container.scrollLeft += speed;

                if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
                    container.scrollLeft = 0;
                }
            }

            animationFrame = requestAnimationFrame(autoScroll);
        };

        animationFrame = requestAnimationFrame(autoScroll);

        return () => cancelAnimationFrame(animationFrame);
    }, [isHovered]);

    /* ── Scroll-triggered entrance animation ── */
    useLayoutEffect(() => {
        if (hasAnimatedInitial.current) return;
        hasAnimatedInitial.current = true;

        const ctx = gsap.context(() => {
            /* Section fade-in */
            gsap.fromTo(
                sectionRef.current,
                { opacity: 0, y: 24 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 90%",
                        once: true,
                    },
                },
            );

            /* Header stagger */
            const headerTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 82%",
                    once: true,
                },
            });

            headerTl
                .fromTo(
                    headingRef.current,
                    { opacity: 0, y: 28, clipPath: "inset(0 0 100% 0)" },
                    {
                        opacity: 1,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                        duration: 0.65,
                        ease: "power3.out",
                    },
                )
                .fromTo(
                    subtitleRef.current,
                    { opacity: 0, y: 12 },
                    { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
                    "-=0.3",
                )
                .fromTo(
                    viewAllRef.current,
                    { opacity: 0, x: 16 },
                    { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" },
                    "-=0.25",
                );

            /* Cards staggered reveal */
            const cards = cardRefs.current.filter(Boolean);
            if (cards.length > 0) {
                gsap.fromTo(
                    cards,
                    { opacity: 0, y: 36, scale: 0.95 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.65,
                        stagger: 0.1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: sliderRef.current,
                            start: "top 82%",
                            once: true,
                        },
                    },
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className={`${styles.section} container-large`}>
            {/* ── Header ── */}
            <div className={styles.header}>
                <div className={styles.headerLeft}>
                    <h2 ref={headingRef} className={styles.heading}>
                        Choose Your Track
                    </h2>
                    <p ref={subtitleRef} className={styles.subtitle}>
                        Curated skill tracks for every competitive spirit.
                    </p>
                </div>
                <a ref={viewAllRef} href="#" className={styles.viewAll}>
                    View All Tracks →
                </a>
            </div>

            {/* ── Slider ── */}
            <div
                className={styles.sliderWrapper}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Left arrow — inside wrapper so it's not clipped */}
                <button
                    className={`${styles.navArrow} ${styles.navArrowLeft} ${!canGoBackward ? styles.navArrowDisabled : ""
                        }`}
                    onClick={goToPrev}
                    disabled={!canGoBackward}
                    aria-label="Scroll left"
                >
                    ‹
                </button>

                <div ref={sliderRef} className={styles.slider}>
                    {ARENAS.map((arena, index) => (
                        <div
                            key={arena.id}
                            className={styles.sliderItem}
                            data-slider-item
                        >
                            <ArenaCard
                                ref={setCardRef(index)}
                                {...arena}
                                animationDelay={index * 80}
                            />
                        </div>
                    ))}
                </div>

                {/* Right arrow */}
                <button
                    className={`${styles.navArrow} ${styles.navArrowRight} ${!canGoForward ? styles.navArrowDisabled : ""
                        }`}
                    onClick={goToNext}
                    disabled={!canGoForward}
                    aria-label="Scroll right"
                >
                    ›
                </button>
            </div>
        </section>
    );
}
