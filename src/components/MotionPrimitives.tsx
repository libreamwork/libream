"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";

export const LIBREAM_EASE = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left libream-gradient pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface SectionHeadingProps {
  number?: string;
  label: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  number,
  label,
  heading,
  subheading,
  align = "left",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: "some" }}
      style={{ transformPerspective: 1000 }}
      transition={{ duration: 0.65, ease: LIBREAM_EASE }}
      className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0B1120] ${
          isCenter ? "justify-center" : ""
        }`}
      >
        {number && (
          <>
            <span className="font-mono text-[11px] font-bold libream-gradient-text">
              {number}
            </span>
            <span className="h-3 w-[1px] bg-[#CBD5E1]" aria-hidden="true" />
          </>
        )}
        <span className="uppercase tracking-[0.08em] text-[#475569]">
          {label}
        </span>
      </div>

      <div className="overflow-hidden">
        <motion.h2
          initial={{ y: 26, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, delay: 0.06, ease: LIBREAM_EASE }}
          className="font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#0B1120] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]"
        >
          {heading}
        </motion.h2>
      </div>

      {subheading && (
        <motion.p
          initial={{ y: 16, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, delay: 0.14, ease: LIBREAM_EASE }}
          className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg"
        >
          {subheading}
        </motion.p>
      )}
    </motion.div>
  );
}

interface PageHeroProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  rightSlot?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  heading,
  subheading,
  rightSlot,
}: PageHeroProps) {
  const words = heading.split(" ");

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0]/90 bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 libream-grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[12%] h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-14 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: LIBREAM_EASE }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#475569]"
            >
              <span className="h-2 w-2 rounded-full libream-gradient" />
              <span>{eyebrow}</span>
            </motion.div>

            <h1 className="font-heading text-4xl font-extrabold tracking-[-0.028em] text-[#0B1120] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {words.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="mr-[0.24em] inline-block overflow-hidden align-bottom"
                >
                  <motion.span
                    initial={{ y: 34, opacity: 0, rotateX: 16 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    style={{ transformPerspective: 800 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.04 + idx * 0.04,
                      ease: LIBREAM_EASE,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: LIBREAM_EASE }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg"
            >
              {subheading}
            </motion.p>
          </div>

          {rightSlot && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: LIBREAM_EASE }}
              className="shrink-0"
            >
              {rightSlot}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

interface Reveal3DProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal3D({
  children,
  delay = 0,
  className = "",
  ...rest
}: Reveal3DProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, rotateX: 7, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      style={{ transformPerspective: 1100 }}
      transition={{ duration: 0.6, delay, ease: LIBREAM_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  active?: boolean;
  disableLift?: boolean;
  enableTilt?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
  active = false,
  disableLift = false,
  enableTilt = true,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 22 });
  const [hovered, setHovered] = useState(false);

  const spotlightBorder = useMotionTemplate`radial-gradient(290px circle at ${mouseX}px ${mouseY}px, rgba(6, 182, 212, 0.62), rgba(37, 99, 235, 0.38) 45%, transparent 78%)`;
  const spotlightFill = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(6, 182, 212, 0.07), rgba(37, 99, 235, 0.03) 50%, transparent 80%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (enableTilt && !disableLift) {
      const pctX = x / rect.width - 0.5;
      const pctY = y / rect.height - 0.5;
      rawRotateX.set(-pctY * 5.5);
      rawRotateY.set(pctX * 5.5);
    }
  }

  function handleMouseLeave() {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={
        enableTilt && !disableLift
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1050,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      whileHover={disableLift ? undefined : { y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={`group relative rounded-2xl p-[1px] transition-shadow duration-300 ${
        active
          ? "shadow-[0_22px_50px_-24px_rgba(37,99,235,0.36)]"
          : "hover:shadow-[0_24px_54px_-24px_rgba(11,17,32,0.18)]"
      } ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-2xl transition-colors duration-300 ${
          active ? "libream-gradient opacity-95" : "bg-[#E2E8F0]"
        }`}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          background: spotlightBorder,
          opacity: hovered ? 1 : 0,
        }}
      />

      <div
        className={`relative h-full w-full overflow-hidden rounded-[15px] bg-[#F8FAFC] ${innerClassName}`}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: spotlightFill,
            opacity: hovered ? 1 : 0,
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </motion.div>
  );
}

interface WorkplacePhotoFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
}

/**
 * Pure, text-free rounded workplace photograph frame with subtle 3D pointer tilt
 * and smooth hover zoom (scale: 1.03). Never overlays badges or text onto images.
 */
export function WorkplacePhotoFrame({
  src,
  alt,
  caption,
  aspectClass = "aspect-[16/10]",
}: WorkplacePhotoFrameProps) {
  const frameRef = useRef<HTMLElement | null>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(rawRy, { stiffness: 220, damping: 22 });

  function handleMove(e: React.MouseEvent<HTMLElement>) {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRx.set(-py * 4.5);
    rawRy.set(px * 4.5);
  }

  function handleLeave() {
    rawRx.set(0);
    rawRy.set(0);
  }

  return (
    <motion.figure
      ref={frameRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 shadow-[0_18px_44px_-26px_rgba(11,17,32,0.18)]"
    >
      <div
        className={`relative ${aspectClass} overflow-hidden rounded-xl bg-slate-100`}
      >
        <motion.img
          src={src}
          alt={alt}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.55, ease: LIBREAM_EASE }}
          className="h-full w-full object-cover"
        />
      </div>
      {caption && (
        <figcaption className="px-3 pb-2 pt-3 text-xs leading-relaxed text-[#475569]">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}

export function RollingNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const controls = animate(prevRef.current, value, {
      duration: 0.45,
      ease: LIBREAM_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    prevRef.current = value;
    return () => controls.stop();
  }, [value]);

  return <span>{display}</span>;
}
