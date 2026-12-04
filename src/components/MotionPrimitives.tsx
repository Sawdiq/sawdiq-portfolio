"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
} as const;

type FadeInTag = "div" | "section" | "article" | "header" | "footer" | "aside";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  as?: FadeInTag;
  immediate?: boolean;
  id?: string;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.55,
  y = 14,
  as = "div",
  immediate = false,
  id,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  const initialProps = prefersReducedMotion ? false : { opacity: 0, y };
  const targetProps = { opacity: 1, y: 0 };
  const transitionProps = prefersReducedMotion
    ? { duration: 0 }
    : { duration, delay, ease: EASE_EDITORIAL };

  const sharedMotionProps = immediate
    ? {
        id,
        className,
        initial: initialProps,
        animate: targetProps,
        transition: transitionProps,
      }
    : {
        id,
        className,
        initial: initialProps,
        whileInView: targetProps,
        viewport: VIEWPORT_CONFIG,
        transition: transitionProps,
      };

  switch (as) {
    case "section":
      return <motion.section {...sharedMotionProps}>{children}</motion.section>;
    case "article":
      return <motion.article {...sharedMotionProps}>{children}</motion.article>;
    case "header":
      return <motion.header {...sharedMotionProps}>{children}</motion.header>;
    case "footer":
      return <motion.footer {...sharedMotionProps}>{children}</motion.footer>;
    case "aside":
      return <motion.aside {...sharedMotionProps}>{children}</motion.aside>;
    default:
      return <motion.div {...sharedMotionProps}>{children}</motion.div>;
  }
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  immediate?: boolean;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.07,
  delayChildren = 0.04,
  immediate = false,
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: prefersReducedMotion
        ? { staggerChildren: 0, delayChildren: 0 }
        : { staggerChildren: staggerDelay, delayChildren },
    },
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        variants={containerVariants}
        initial={prefersReducedMotion ? "visible" : "hidden"}
        animate="visible"
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  y?: number;
  duration?: number;
}

export function StaggerItem({
  children,
  className,
  y = 14,
  duration = 0.5,
}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration, ease: EASE_EDITORIAL },
    },
  };

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
