"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

import "./horizontal-rail.css";

type HorizontalRailProps = {
  label: string;
  variant: "projects" | "photos";
  children: ReactNode;
};

export function HorizontalRail({
  label,
  variant,
  children,
}: HorizontalRailProps) {
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const stops = useRef<number[]>([]);
  const [current, setCurrent] = useState(0);
  const [ready, setReady] = useState(false);
  const count = Children.count(children);
  const itemName = variant === "photos" ? "photo" : "project";

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateCurrent = () => {
      const left = track.scrollLeft;
      let nearest = 0;
      for (let i = 1; i < stops.current.length; i++) {
        if (
          Math.abs(stops.current[i] - left) <
          Math.abs(stops.current[nearest] - left)
        ) {
          nearest = i;
        }
      }
      setCurrent(nearest);
    };

    const measure = () => {
      const end = track.scrollWidth - track.clientWidth;
      stops.current = Array.from(track.children, (item) => {
        const slide = item as HTMLElement;
        const centered =
          slide.offsetLeft + (slide.offsetWidth - track.clientWidth) / 2;
        return Math.max(0, Math.min(end, centered));
      });
      updateCurrent();
      setReady(end > 1);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    for (const slide of track.children) observer.observe(slide);
    track.addEventListener("scroll", updateCurrent, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updateCurrent);
    };
  }, [count]);

  function moveTo(index: number) {
    const left = stops.current[index];
    if (left === undefined) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    trackRef.current?.scrollTo({
      left,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    let index: number;
    switch (event.key) {
      case "ArrowLeft":
        index = current - 1;
        break;
      case "ArrowRight":
        index = current + 1;
        break;
      case "Home":
        index = 0;
        break;
      case "End":
        index = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    moveTo(index);
  }

  return (
    <div
      className={`horizontal-rail horizontal-rail--${variant}`}
      data-ready={ready}
    >
      <div className="horizontal-rail__controls">
        <p
          role="status"
          aria-atomic="true"
          className="horizontal-rail__position"
        >
          <span className="sr-only">{itemName} </span>
          <span>{String(current + 1).padStart(2, "0")}</span>
          <span aria-hidden="true"> / </span>
          <span className="sr-only"> of </span>
          <span>{String(count).padStart(2, "0")}</span>
        </p>
        <div className="horizontal-rail__line" aria-hidden="true" />
        <div className="horizontal-rail__buttons">
          <button
            type="button"
            aria-controls={trackId}
            aria-label={`Previous ${itemName}`}
            aria-disabled={current === 0}
            onClick={() => moveTo(current - 1)}
          >
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-controls={trackId}
            aria-label={`Next ${itemName}`}
            aria-disabled={current === count - 1}
            onClick={() => moveTo(current + 1)}
          >
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        id={trackId}
        ref={trackRef}
        className="horizontal-rail__track"
        tabIndex={0}
        role="region"
        aria-label={label}
        onKeyDown={handleKey}
      >
        {children}
      </div>
    </div>
  );
}
