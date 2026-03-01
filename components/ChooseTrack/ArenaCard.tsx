"use client";

import React, { forwardRef, useRef, useCallback } from "react";
import gsap from "gsap";
import styles from "./ArenaCard.module.css";
import type { ArenaItem } from "./arenas.data";

const ICON_MAP: Record<string, React.ReactNode> = {
    architecture: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.iconSvg}>
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
            <path d="M10 6.5h4M6.5 10v4M17.5 10v4M10 17.5h4" />
        </svg>
    ),
    security: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.iconSvg}>
            <path d="M12 2l8 4v6c0 5.25-3.5 8.75-8 10-4.5-1.25-8-4.75-8-10V6l8-4z" />
            <path d="M9 12l2 2 4-4" />
        </svg>
    ),
    algorithms: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.iconSvg}>
            <path d="M4 6h16M4 12h10M4 18h6" />
            <circle cx="19" cy="12" r="2" />
            <circle cx="14" cy="18" r="2" />
        </svg>
    ),
    cloud: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.iconSvg}>
            <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" />
        </svg>
    ),
    ml: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.iconSvg}>
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01" />
            <path d="M9 12h6M12 9v6" />
        </svg>
    ),
    web: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.iconSvg}>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
            <path d="M2 12h20M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10c-2.5-3-4-6.5-4-10s1.5-7 4-10z" />
        </svg>
    ),
    devops: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.iconSvg}>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
        </svg>
    ),
    blockchain: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.iconSvg}>
            <rect x="2" y="7" width="6" height="6" rx="1" />
            <rect x="16" y="7" width="6" height="6" rx="1" />
            <rect x="9" y="2" width="6" height="6" rx="1" />
            <rect x="9" y="14" width="6" height="6" rx="1" />
            <path d="M8 10h1M15 10h1M12 8v1M12 14v-1" />
        </svg>
    ),
    api: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.iconSvg}>
            <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
            <path d="M14.5 4l-5 16" />
        </svg>
    ),
};

function getWinRateColor(winRate: number): string {
    if (winRate >= 60) return "#0BDA16";
    if (winRate >= 40) return "#F5A623";
    return "#FF4757";
}

interface ArenaCardProps extends ArenaItem {
    animationDelay: number;
}

const ArenaCard = forwardRef<HTMLDivElement, ArenaCardProps>(function ArenaCard(
    { title, iconKey, rank, winRate, isActive, animationDelay },
    ref,
) {
    const cardClass = `${styles.card} ${isActive ? styles.active : ""}`;
    const btnClass = `${styles.playBtn} ${isActive ? styles.playBtnPrimary : styles.playBtnInactive}`;
    const btnRef = useRef<HTMLButtonElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    /* ── Subtle GSAP hover for Play button ── */
    const onBtnEnter = useCallback(() => {
        if (!btnRef.current) return;
        gsap.to(btnRef.current, {
            scale: 1.03,
            duration: 0.25,
            ease: "power2.out",
        });
    }, []);

    const onBtnLeave = useCallback(() => {
        if (!btnRef.current) return;
        gsap.to(btnRef.current, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
        });
    }, []);

    /* ── Enhanced Card hover effects ── */
    const onCardEnter = useCallback(() => {
        if (!glowRef.current) return;
        gsap.to(glowRef.current, {
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
        });

        // Add subtle scale effect to entire card
        if (ref && typeof ref !== 'function') {
            gsap.to(ref.current, {
                scale: 1.02,
                duration: 0.3,
                ease: "power2.out",
            });
        }
    }, [ref]);

    const onCardLeave = useCallback(() => {
        if (!glowRef.current) return;
        gsap.to(glowRef.current, {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
        });

        // Reset scale effect
        if (ref && typeof ref !== 'function') {
            gsap.to(ref.current, {
                scale: 1,
                duration: 0.35,
                ease: "power2.out",
            });
        }
    }, [ref]);

    return (
        <div
            ref={ref}
            className={cardClass}
            onMouseEnter={onCardEnter}
            onMouseLeave={onCardLeave}
        >
            {/* Hover glow overlay */}
            <div ref={glowRef} className={styles.hoverGlow} />

            <div className={styles.iconArea}>
                {ICON_MAP[iconKey] ?? ICON_MAP["algorithms"]}
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>

                <div className={styles.meta}>
                    <span className={styles.metaLabel}>
                        Rank:{" "}
                        <span className={`${styles.metaValue} ${styles.rankValue}`}>
                            {rank}
                        </span>
                    </span>
                    <span className={styles.metaLabel}>
                        Win Rate:{" "}
                        <span
                            className={styles.metaValue}
                            style={{ color: getWinRateColor(winRate) }}
                        >
                            {winRate}%
                        </span>
                    </span>
                </div>

                <button
                    ref={btnRef}
                    className={btnClass}
                    onMouseEnter={onBtnEnter}
                    onMouseLeave={onBtnLeave}
                >
                    Play Track
                </button>
            </div>
        </div>
    );
});

export default ArenaCard;
